import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MessOwnerLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Mess Owner Login</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500">
            Sign In
          </Button>
          <div className="text-center text-sm">
            Don't have an account?{" "}
            <Link href="/signup/mess-owner" className="text-orange-600 hover:underline">
              Register your mess
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}