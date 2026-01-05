'use client';
import Button from '@/components/ui/buttons/Button';

export default function DocumentAction({ styles }: { styles: string }) {
  function openDoc() {
    alert('Open with google docs');
  }
  return (
    <div className="block lg:flex justify-center items-center">
      <Button onClick={openDoc} className={styles}>
        Open With Word
      </Button>
    </div>
  );
}
