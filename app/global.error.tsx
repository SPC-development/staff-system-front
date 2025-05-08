import React, { useEffect, useState } from 'react';

//Production global error

const GlobalError = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // Render nothing on the server
  }

  return <div>GlobalError</div>;
};

export default GlobalError;
