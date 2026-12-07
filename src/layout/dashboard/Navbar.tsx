"use client";
import ThemeToggle from "@/components/ThemeToggle";
import { useGetUserProfile } from "@/hooks/useUserHooks";
import Image from "next/image";

const Navbar = () => {
  const { data: userProfile } = useGetUserProfile();
  console.log("userprofile", userProfile)
  return (
    <header className="w-full h-11 px-6 flex items-center justify-between  bg-background">
      {/* Welcome Message */}
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Welcome back, {userProfile?.data?.name}!
        </h2>
        <p className="text-xs text-muted-foreground">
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
