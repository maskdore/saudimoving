import { redirect } from 'next/navigation';

export default function NotFound() {
  // Redirect to the homepage
  redirect('/');
  
  // This part won't be executed due to the redirect
  return null;
}
