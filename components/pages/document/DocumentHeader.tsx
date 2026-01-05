import DocumentAction from './DocumentAction';

export default function DocumentHeader() {
  return (
    <div className="lg:block flex flex-wrap justify-between items-start mb-12 lg:mb-8 py-10">
      <div>
        <h1 className="mb-2 font-bold text-2xl">Project Document</h1>
        <p className="mb-4 text-secondary-default text-xl">
          use this standart document in word to create a project document
        </p>
      </div>

      <DocumentAction styles={'lg:hidden flex items-center text-sm'} />
    </div>
  );
}
