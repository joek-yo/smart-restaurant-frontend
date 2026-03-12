export default function Home() {
  console.log('API URL:', process.env.NEXT_PUBLIC_API_URL);
  return <h1>Welcome</h1>;
}