import { WelcomeScreen } from '@/components/welcome-screen';
import { DashboardAppLauncher } from '@/components/dashboard/dashboard-app-launcher';

export default function DashboardPage() {
  return <>
    <WelcomeScreen/>
    <DashboardAppLauncher className="mx-auto w-full max-w-[1080px] px-4 pb-8 sm:px-8" />
  </>;
}
