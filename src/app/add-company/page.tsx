import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import AddCompanyForm from './AddCompanyForm';

export const metadata = {
  title: 'إضافة شركة | Saudi Moving',
  description: 'أضف شركة نقل العفش الخاصة بك إلى دليل Saudi Moving للوصول إلى عملاء جدد',
};

export default function AddCompanyPage() {
  return (
    <MainLayout>
      <div className="container py-8">
        <AddCompanyForm />
      </div>
    </MainLayout>
  );
}
