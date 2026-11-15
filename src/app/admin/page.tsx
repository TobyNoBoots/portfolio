import LoginForm from "@/components/LoginForm";
const API_BASE_URL: string | undefined = process.env.BASE_URL;
const LOGIN_URL: string = `${API_BASE_URL}/api/admin`;

export default function Admin() {
  return <LoginForm loginUrl={LOGIN_URL} />;
}
