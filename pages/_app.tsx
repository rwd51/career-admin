import { SessionProvider } from 'next-auth/react';
import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import 'styles/globals.css';
import { SWRConfig } from 'swr';
import agentApi from '../components/agentapi/Agentapi';
import { Authorizer } from '../components/auth';
import LayoutComponent from '../components/layout/Layout';


const fetcher = (url: string) => agentApi.get(url).then((res) => res.data);
const swrOptions = {
  fetcher,
  refreshInterval: 0,
  revalidateOnFocus: false,
  revalidateOnMount: true,
  revalidateOnReconnect: false,
  refreshWhenOffline: false,
  refreshWhenHidden: false,
  shouldRetryOnError: false,
};
export default function App({
  Component,
  pageProps: { session, ...pageProps },
}: AppProps) {
  const router = useRouter();
  const isLoginPage = router.pathname === '/';

  const getComponent = () => {
    if (isLoginPage) {
      return (
        <Component {...pageProps} />);
    }
    else {
      return (
          <LayoutComponent>
            <Component {...pageProps} />
          </LayoutComponent>
      );
    }
  };

  return (
    <SessionProvider session={session}>
      <SWRConfig value={swrOptions}>
        <Authorizer>
          {getComponent()}
        </Authorizer>
      </SWRConfig>
    </SessionProvider>
  );
}
