import { api, formData, toast } from "../api";
import { Input, Button, PasswordInput } from "../components/ui";
export default function Login({ onLogin }) {
  const submit = (e) =>
    api("login", "POST", Object.fromEntries(formData(e))).then(
      (d) => onLogin(d.token),
      (x) => toast(x.message, "error"),
    );
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="hidden flex-col justify-center bg-linear-to-br from-blue-900 to-indigo-600 p-12 text-white md:flex">
        <h1 className="text-4xl font-bold">🎓 Northbridge University</h1>
        <p className="mt-3 text-blue-100">
          Empowering Students. Building Futures.
        </p>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <h2 className="mb-6 text-2xl font-bold">Log in</h2>
          <form onSubmit={submit}>
            <Input
              name="roll"
              placeholder="Roll number"
              defaultValue="21CS10045"
            />
            <PasswordInput name="password" placeholder="Password" />
            <Button className="w-full">Log in</Button>
          </form>
          <p className="mt-4 text-xs text-slate-500">
            Student: 21CS10045 / student123
            <br />
            Admin: admin / admin123
          </p>
        </div>
      </div>
    </div>
  );
}