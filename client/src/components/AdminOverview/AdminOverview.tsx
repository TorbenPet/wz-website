import AdminTabs from "./AdminTabs/AdminTabs";

const AdminOverview = () => {
  return (
    <div className="flex w-full min-w-0 flex-col gap-4 px-4 py-4 sm:px-8 sm:py-8 2xl:px-64">
      <AdminTabs />
    </div>
  );
};

export default AdminOverview;
