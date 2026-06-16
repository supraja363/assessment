import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReportDetail } from './components/ReportDetail';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ReportDetail reportId="REPLACE_WITH_REPORT_ID" />
    </QueryClientProvider>
  </StrictMode>
);
