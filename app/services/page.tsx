'use client';

import { useEffect } from 'react';

export default function ServicesPage() {
  useEffect(() => {
    window.location.replace('/tis_virtual_office_v6.html');
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#08111d] text-white flex flex-col">
      <iframe
        src="/tis_virtual_office_v6.html"
        title="Kantor Virtual 3D — PT Titian Inti Survei"
        className="w-full h-screen border-0 flex-1"
      />
    </div>
  );
}
