import './App.css';
import AutoBatchEventHandler from './components/AutoBatchEventHandler';
import AutoBatchOther from './components/AutoBatchOther';
import ReactQuery from './components/ReactQuery';
import Transition from './components/Transition';

function App() {
  console.log('レンダリング')
  return (
    <div className="App">
      <AutoBatchEventHandler />
      <AutoBatchOther />

      <hr />
      <Transition />

      <hr />
      {/* <ErrorBoundary fallback={<div>全体のエラーが発生しました</div>}>
        <Suspense fallback={<div>全体のLoading...</div>}> */}
          <ReactQuery />
        {/* </Suspense>
      </ErrorBoundary> */}
    </div>
  );
}

export default App;
