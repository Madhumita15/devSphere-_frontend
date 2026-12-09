"use client";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useGetUserProfile } from "@/hooks/useUserHooks";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const { data: userProfile } = useGetUserProfile();
  console.log("userprofile", userProfile)
  const router = useRouter()
  return (
    <header className="w-full h-11 px-6 flex items-center justify-between  bg-background">
      <div  className="hidden md:block">
  <Button
    variant="outline"
    size="sm"
    onClick={() => router.push("/")}
    className="gap-2 border-border/70 bg-card/70 hover:border-primary/40 hover:bg-primary/5"
  >
    <ArrowLeft size={16} />
     Back Home
  </Button>
</div>
      {/* Welcome Message */}
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Welcome back, {userProfile?.data?.name}!
        </h2>
        <p className="text-xs text-muted-foreground md:block hidden">
          Heres whats happening with your workspace today.
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        <ThemeToggle />

        {/* Profile Image */}
       <div className="w-10 h-10 rounded-full overflow-hidden border border-border cursor-pointer">
          {userProfile?.data?.profile_image ? (
            <Image
              src={userProfile?.data?.profile_image}
              alt="Profile"
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted text-foreground">
              {userProfile?.data?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
           )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
