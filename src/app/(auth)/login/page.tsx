"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/icons";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useAuth } from "@/context/auth-context";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // This is a mock login. In a real app, you'd call Firebase Auth.
    if (email && password) {
      const now = new Date();
      // In a real app, you'd fetch these dates from Firestore for the user.
      const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      if (now >= startDate && now <= endDate) {
        // Mock role-based login
        const role = email === "admin@example.com" ? "admin" : "user";
        const user = { email, role, name: "Kullanıcı" };
        
        login(user);

        toast({
          title: "Giriş Başarılı",
          description: "Yönetim paneline yönlendiriliyorsunuz.",
        });
        router.push("/dashboard");
      } else {
        toast({
          variant: "destructive",
          title: "Giriş Başarısız",
          description:
            "Hesabınız için tanımlanmış aktif bir kullanım dönemi bulunmamaktadır.",
        });
      }
    } else {
      toast({
        variant: "destructive",
        title: "Eksik Bilgi",
        description: "Lütfen e-posta ve parolanızı girin.",
      });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="flex flex-col gap-4 w-full max-w-sm">
        <Card>
          <CardHeader className="items-center">
            <Logo className="h-10 w-10 mb-2" />
            <CardTitle>InventoryFlow</CardTitle>
            <CardDescription>
              Devam etmek için lütfen giriş yapın.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-posta</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Parola</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleLogin}>
              Giriş Yap
            </Button>
          </CardFooter>
        </Card>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Test Bilgileri</AlertTitle>
          <AlertDescription>
            <p className="mb-2">Herhangi bir parola kullanabilirsiniz.</p>
            <p><b>Admin:</b> admin@example.com</p>
            <p><b>Kullanıcı:</b> user@example.com</p>
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
