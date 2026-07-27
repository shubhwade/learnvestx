"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import Link from "next/link";
import { User, Mail, Wallet, Trophy, Award, LogOut } from "lucide-react";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [certificates, setCertificates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      api.certificates
        .list()
        .then(setCertificates)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-2 border-border/40 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 font-sans">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Account</p>
          <h1 className="mt-2 text-4xl font-bold font-display tracking-tight text-foreground">Profile</h1>
        </div>
        <button
          onClick={handleLogout}
          className="btn-secondary px-4 py-2 flex items-center gap-2 text-muted-foreground hover:text-foreground"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      {/* User Info Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="p-6 rounded-2xl border border-border/40 bg-card">
          <h3 className="mb-4 text-lg font-semibold font-display tracking-tight text-foreground">Account Details</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-medium text-foreground">{user.name || "Not set"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium text-foreground">{user.email}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-border/40 bg-card">
          <h3 className="mb-4 text-lg font-semibold font-display tracking-tight text-foreground">Stats</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Trophy className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Total Points</p>
                <p className="font-semibold text-foreground font-mono">{user.totalPoints.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground/80 mt-1">Accumulated by completing interactive lessons, finishing module challenges, and achieving passing scores in assessments.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Wallet className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Virtual Balance</p>
                <p className="font-semibold text-foreground font-mono">₹{Number(user.virtualBalance).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground/80 mt-1">Simulated practice capital for training in risk management. This capital is virtual and cannot be withdrawn.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Certificates</p>
                <p className="font-semibold text-foreground font-mono">{loading ? '...' : certificates.length}</p>
                <p className="text-xs text-muted-foreground/80 mt-1">Official credentials unlocked upon completing individual modules and passing the corresponding quizzes.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificates */}
      {certificates.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-border/40 bg-card">
          <div className="p-6 border-b border-border/40">
            <h2 className="text-xl font-semibold font-display tracking-tight text-foreground">Your Certificates</h2>
            <p className="mt-1 text-sm text-muted-foreground font-mono">{certificates.length} earned</p>
          </div>
          <div className="divide-y divide-border/40">
            {certificates.map((cert) => (
              <div key={cert.id} className="px-6 py-4 flex items-center justify-between hover:bg-background/40 transition-colors">
                <div>
                  <p className="font-medium text-foreground">{cert.name}</p>
                  <p className="text-sm text-muted-foreground font-mono">
                    {new Date(cert.dateIssued).toLocaleDateString()} • {cert.certificateId}
                  </p>
                </div>
                <button className="btn-secondary px-3 py-1.5 text-xs text-foreground">
                  View Certificate
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
