import { Metadata } from "next"

import ResetPassword from "@modules/account/components/reset-password"

export const metadata: Metadata = {
  title: "Redefinir palavra-passe",
  description: "Defina uma nova palavra-passe para a sua conta.",
}

export default function ResetPasswordPage() {
  return (
    <div className="w-full flex justify-center px-8 py-12">
      <ResetPassword />
    </div>
  )
}
