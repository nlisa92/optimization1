import { useRef, memo } from "react";

const withRenderTracker = (WrappComp, name) => {
  return memo((props) => {
    const renderCount = useRef(0);
    renderCount.current += 1;
    console.log(`Компонент ${name} рендерился ${renderCount.current} раз`);
    return <WrappComp {...props} />;
  });
};
export default withRenderTracker;
