import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { isLoggedIn } from './CheckLogin';


const Authorizer = ({ children }: { children: JSX.Element }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isLoggedIn()) {
      localStorage.clear();
      if (router.pathname !== '/') {
        router.push("/").then(() => {
          setLoading(false);
        })
      } else {
        setLoading(false)
      }
    } else{
      setLoading(false)
    }
  }, [])
  return (loading ? <></> : <>{children}</>);
};

export default Authorizer;
