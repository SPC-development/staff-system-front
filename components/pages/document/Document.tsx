import DocumentHeader from './DocumentHeader';
import DocumentPreview from './DocumentPreview';
import DocumentAction from './DocumentAction';

export default function Document() {
  return (
    <>
      <DocumentHeader />
      <DocumentPreview />
      <DocumentAction styles={'hidden lg:block px-14 py-2'} />
    </>
  );
}
