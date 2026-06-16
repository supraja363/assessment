import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

type Attachment = {
  url: string;
  receivedAt: string;
};

type Report = {
  id: string;
  agentName: string;
  location: string;
  status: 'draft' | 'submitted';
  startedAt: string;
  submittedAt?: string | null;
  attachments: Attachment[];
};

type ApiResponse<T> = {
  success: boolean;
  data: T;
  error?: {
    message: string;
  };
};

type ReportDetailProps = {
  reportId: string;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const getErrorMessage = async (response: Response) => {
  try {
    const body = (await response.json()) as ApiResponse<unknown>;
    return body.error?.message || `Request failed with status ${response.status}`;
  } catch {
    return `Request failed with status ${response.status}`;
  }
};

const fetchReport = async (reportId: string): Promise<Report> => {
  const response = await fetch(`${API_BASE_URL}/reports/${reportId}`);

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  const body = (await response.json()) as ApiResponse<Report>;
  return body.data;
};

const submitReport = async (reportId: string): Promise<Report> => {
  const response = await fetch(`${API_BASE_URL}/reports/${reportId}/submit`, {
    method: 'PATCH'
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  const body = (await response.json()) as ApiResponse<Report>;
  return body.data;
};

const formatDateTime = (value: string) => {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date(value));
};

export const ReportDetail = ({ reportId }: ReportDetailProps) => {
  const queryClient = useQueryClient();

  const {
    data: report,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ['report', reportId],
    queryFn: () => fetchReport(reportId),
    enabled: Boolean(reportId)
  });

  const submitMutation = useMutation({
    mutationFn: () => submitReport(reportId),
    onSuccess: (updatedReport) => {
      queryClient.setQueryData(['report', reportId], updatedReport);
    }
  });

  if (isLoading) {
    return <p>Loading report...</p>;
  }

  if (isError) {
    return <p role="alert">Error: {error.message}</p>;
  }

  if (!report) {
    return <p>No report found.</p>;
  }

  const isSubmitted = report.status === 'submitted';

  return (
    <section>
      <h2>Report Detail</h2>

      <p>
        <strong>Agent:</strong> {report.agentName}
      </p>
      <p>
        <strong>Location:</strong> {report.location}
      </p>
      <p>
        <strong>Status:</strong> {report.status}
      </p>
      <p>
        <strong>Started At:</strong> {formatDateTime(report.startedAt)}
      </p>

      <h3>Attachments</h3>
      {report.attachments.length === 0 ? (
        <p>No attachments added.</p>
      ) : (
        <ul>
          {report.attachments.map((attachment, index) => (
            <li key={`${attachment.url}-${attachment.receivedAt}-${index}`}>
              <span>{attachment.url}</span> —{' '}
              <span>{formatDateTime(attachment.receivedAt)}</span>
            </li>
          ))}
        </ul>
      )}

      {submitMutation.isError && (
        <p role="alert">Submit failed: {submitMutation.error.message}</p>
      )}

      <button
        type="button"
        disabled={isSubmitted || submitMutation.isPending}
        onClick={() => submitMutation.mutate()}
      >
        {isSubmitted
          ? 'Already submitted'
          : submitMutation.isPending
            ? 'Submitting...'
            : 'Submit'}
      </button>
    </section>
  );
};
