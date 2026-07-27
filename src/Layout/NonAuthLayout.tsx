import React, {useEffect} from 'react';

// redux
import {useSelector} from 'react-redux';
import {createSelector} from 'reselect';

// const NonAuthLayout = ({children}: any): React.JSX.Element => {
const NonAuthLayout: React.FC<{children: React.ReactNode}> = ({
  children,
}: any) => {
  const selectProperties = createSelector(
    (state: any) => state.Layout,
    layout => ({
      layoutModeType: layout.layoutModeType,
    }),
  );
  const {layoutModeType} = useSelector(selectProperties);

  useEffect(() => {
    if (layoutModeType === 'dark') {
      document.body.setAttribute('data-layout-mode', 'dark');
    } else {
      document.body.setAttribute('data-layout-mode', 'light');
    }
    return () => {
      document.body.removeAttribute('data-layout-mode');
    };
  }, [layoutModeType]);
  return <div>{children}</div>;
};

export default NonAuthLayout;
