import ChairmanDashboard from './ChairmanDashboard';

export default function ViceChairmanDashboard() {
  return (
    <ChairmanDashboard
      userRole="VICE_CHAIRMAN"
      title="Vice Chairman Dashboard"
      allowedTabs={['overview', 'departments', 'create-department', 'users', 'create-user', 'all-tasks', 'create-task', 'admin-tasks']}
      defaultTab="overview"
    />
  );
}