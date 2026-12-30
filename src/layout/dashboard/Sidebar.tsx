
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  Mail,
  FolderKanban,
  UserRound,
  MonitorSmartphone,
  History,
  Menu,
  X,
  ChevronRight,
  LogOut,
  Settings,
  ListTodo,
  ClipboardList,
  Bug,
  ClipboardCheck,
  BugIcon,
  MessageCircle,
  Bell,
} from "lucide-react";

import { useGetOrganizationMemberShip } from "@/hooks/useOrganizationMemberHooks";
import { useGetMyWorkspaceMembership } from "@/hooks/useOrganizationWorkspaceMemberHooks";

import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { logout } from "@/store/slices/auth.slice";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import {
  SidebarGroup,
} from "@/typescript/interface/sidebar.interface";
import { disconnectSocket } from "@/lib/socket";

// ============================================
// LOGO COMPONENT
// ============================================

const Logo = ({
  dashboardPath,
  onClick,
}: {
  dashboardPath: string;
  onClick?: () => void;
}) => {
  return (
    <Link
      href={dashboardPath}
      onClick={onClick}
      className="flex items-center gap-3"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl">
        <Image
          src="/images/logo.png"
          alt="DevSphere logo"
          width={40}
          height={40}
          className="object-cover"
        />
      </div>

      <div className="flex flex-col">
        <span className="text-lg font-bold tracking-tight">
          DevSphere<span className="text-primary">+</span>
        </span>

        <span className="text-xs text-muted-foreground">
          Workspace
        </span>
      </div>
    </Link>
  );
};

// ============================================
// NAVIGATION ITEMS COMPONENT
// ============================================

const NavigationItems = ({
  navigation,
  pathname,
}: {
  navigation: SidebarGroup[];
  pathname: string;
}) => (
  <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
    {navigation.map((group) => (
      <div key={group.title} className="space-y-2.5">
        <h3 className="px-3 text-[10px] font-bold tracking-[0.16em] text-muted-foreground">
          {group.title}
        </h3>

        <div className="space-y-1">
          {group.items.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.path ||
              pathname.startsWith(`${item.path}/`);

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`
                  group relative flex items-center gap-3
                  rounded-lg px-3 py-2.5 text-sm font-medium
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground"
                  }
                `}
              >
                {isActive && (
                  <span className="absolute bottom-2 left-0 top-2 w-0.75 rounded-r-full bg-primary" />
                )}

                <Icon
                  size={19}
                  strokeWidth={isActive ? 2.3 : 1.8}
                  className={`
                    shrink-0 transition-colors
                    ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground group-hover:text-primary"
                    }
                  `}
                />

                <span className="flex-1">{item.name}</span>

                {isActive && (
                  <ChevronRight size={16} className="text-primary" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    ))}
  </nav>
);

// ============================================
// MAIN SIDEBAR COMPONENT
// ============================================

const Sidebar = () => {
  const { accessToken } = useAppSeletor(
    (state) => state.auth
  );

  const dispatch = useAppDispatch();
  const router = useRouter();

  const { organizationId, workspaceId } = useParams<{
    organizationId: string;
    workspaceId: string;
  }>();

  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // ============================================
  // ORGANIZATION MEMBERSHIP
  // ============================================

  const {
    data: memberData,
    isLoading: organizationLoading,
    isError: organizationError,
  } = useGetOrganizationMemberShip(organizationId);

  // ============================================
  // WORKSPACE MEMBERSHIP
  // ============================================

  const {
    data: workspaceMemberData,
    isLoading: workspaceLoading,
    isError: workspaceError,
  } = useGetMyWorkspaceMembership({organizationId, workspaceId});

  // Organization membership response is expected to contain an array.
  const organizationMembership = memberData?.data?.[0];

  const organizationRole = organizationMembership?.role;

  // Workspace membership contains the role assigned in this workspace.
  const workspaceRole = workspaceMemberData?.data?.role;

  // ============================================
  // ROLE RESOLUTION
  // ============================================

  const isOrganizationAdmin =
    organizationRole === "organization-owner" ||
    organizationRole === "organization-admin";

  // Owner/Admin use their organization role.
  // Other members use their selected workspace role.
  const role = isOrganizationAdmin
    ? organizationRole
    : workspaceRole;

  // ============================================
  // EFFECTS
  // ============================================

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  // ============================================
  // BASE PATHS
  // ============================================

  const basePath = `/organization/${organizationId}`;

  // Correct workspace route structure:
  // /organization/:organizationId/workspaces/:workspaceId
  const workspaceBasePath =
    `${basePath}/workspaces/${workspaceId}`;

  // ============================================
  // COMMON MENU
  // ============================================

  const commonMenu: SidebarGroup[] = [
    {
      title: "MY ACCOUNT",
      items: [
        {
          name: "My Profile",
          path: `${basePath}/profile`,
          icon: UserRound,
        },
      ],
    },
    {
      title: "SECURITY",
      items: [
        {
          name: "Active Sessions",
          path: `${basePath}/active-sessions`,
          icon: MonitorSmartphone,
        },
        {
          name: "Login History",
          path: `${basePath}/sessions`,
          icon: History,
        },
      ],
    },

    {
      title: "ORGANIZATION COLLABORATION",
      items: [
        {
          name: "Organization Chat",
          path: `${basePath}/organization-chat`,
          icon: MessageCircle,
        }
      ],
    },
  ];


  const commonSeletedMenu: SidebarGroup[] = [
    {
      title: "MY Workspaces",
      items: [
        {
          name: "My Workspaces",
          path: `${basePath}/workspaces-member`,
          icon: UserRound,
        },
      ],
    },
    {
      title: "MY ACCOUNT",
      items: [
        {
          name: "My Profile",
          path: `${basePath}/profile`,
          icon: UserRound,
        },
      ],
    },
    {
      title: "SECURITY",
      items: [
        {
          name: "Active Sessions",
          path: `${basePath}/active-sessions`,
          icon: MonitorSmartphone,
        },
        {
          name: "Login History",
          path: `${basePath}/sessions`,
          icon: History,
        },
      ],
    },

    {
      title: "ORGANIZATION COLLABORATION",
      items: [
        {
          name: "Organization Chat",
          path: `${basePath}/organization-chat`,
          icon: MessageCircle,
        }
      ],
    },
  ];

  // ============================================
  // OWNER MENU
  // ============================================

  const ownerMenu: SidebarGroup[] = [
    {
      title: "OVERVIEW",
      items: [
        {
          name: "Overview",
          path: `${basePath}/owner/overview`,
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "ORGANIZATION MANAGEMENT",
      items: [
        {
          name: "All Members",
          path: `${basePath}/owner/members`,
          icon: Users,
        },
        {
          name: "Invitations",
          path: `${basePath}/owner/invitations`,
          icon: Mail,
        },
        {
          name: "Workspaces",
          path: `${basePath}/owner/workspaces`,
          icon: FolderKanban,
        },
        {
          name: "Organization Settings",
          path: `${basePath}/owner/settings`,
          icon: Settings,
        },
      ],
    }
  ];

  // ============================================
  // ADMIN MENU
  // ============================================

  const adminMenu: SidebarGroup[] = [
    {
      title: "OVERVIEW",
      items: [
        {
          name: "Overview",
          path: `${basePath}/admin/overview`,
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "ORGANIZATION MANAGEMENT",
      items: [
        {
          name: "All Members",
          path: `${basePath}/owner/members`,
          icon: Users,
        },
        {
          name: "Invitations",
          path: `${basePath}/owner/invitations`,
          icon: Mail,
        },
        {
          name: "Workspaces",
          path: `${basePath}/owner/workspaces`,
          icon: FolderKanban,
        },
      ],
    },
    
  ];

  // ============================================
  // TEAM LEAD MENU
  // ============================================

  const teamLeadMenu: SidebarGroup[] = [
    {
      title: "OVERVIEW",
      items: [
        {
          name: "Overview",
          path: `${workspaceBasePath}/team-lead/overview`,
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "TEAM MANAGEMENT",
      items: [
        {
          name: "My Team",
          path: `${workspaceBasePath}/team-lead/team`,
          icon: Users,
        },
      ],
    },
    {
      title: "TASK MANAGEMENT",
      items: [
        {
          name: "Team Tasks",
          path: `${workspaceBasePath}/team-lead/tasks`,
          icon: ListTodo,
        },
        {
          name: "Review Tasks",
          path: `${workspaceBasePath}/team-lead/reviews`,
          icon: ClipboardCheck,
        },
      ],
    },

    {
      title: "REPORT MANAGEMENT",
      items: [
        {
          name: "Tasks Reports",
          path: `${workspaceBasePath}/team-lead/reports`,
          icon: BugIcon,
        }
      ]
    
    },
    {
      title: "COLLABORATION",
      items: [
        {
          name: "Project Chat",
          path: `${basePath}/organization-chat`,
          icon: MessageCircle,
        },
        {
          name: "Notifications",
          path: `${workspaceBasePath}/team-lead/notifications`,
          icon: Bell,
        },
      ],
    },
  ];

  // ============================================
  // DEVELOPER MENU
  // ============================================

  const developerMenu: SidebarGroup[] = [
    {
      title: "OVERVIEW",
      items: [
        {
          name: "Overview",
          path: `${workspaceBasePath}/developer/overview`,
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "MY WORK",
      items: [
        {
          name: "My Projects",
          path: `${workspaceBasePath}/developer/projects`,
          icon: FolderKanban,
        },
        {
          name: "My Tasks",
          path: `${workspaceBasePath}/developer/tasks`,
          icon: ListTodo,
        },
      ],
    },
    {
      title: "COLLABORATION",
      items: [
        {
          name: "Project Chat",
          path: `${workspaceBasePath}/developer/chat`,
          icon: MessageCircle,
        },
        {
          name: "Notifications",
          path: `${workspaceBasePath}/developer/notifications`,
          icon: Bell,
        },
      ],
    },
  ];

  // ============================================
  // TESTER MENU
  // ============================================

  const testerMenu: SidebarGroup[] = [
    {
      title: "OVERVIEW",
      items: [
        {
          name: "Overview",
          path: `${workspaceBasePath}/tester/overview`,
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "TEST MANAGEMENT",
      items: [
        {
          name: "Assigned Tests",
          path: `${workspaceBasePath}/tester/tasks`,
          icon: ClipboardList,
        },
        {
          name: "Bug Reports",
          path: `${workspaceBasePath}/tester/bugs`,
          icon: Bug,
        }
      ],
    },
    {
      title: "COLLABORATION",
      items: [
        {
          name: "Project Chat",
          path: `${workspaceBasePath}/tester/chat`,
          icon: MessageCircle,
        },
        {
          name: "Notifications",
          path: `${workspaceBasePath}/tester/notifications`,
          icon: Bell,
        },
      ],
    },
  ];

  // ============================================
  // PROJECT MANAGER MENU
  // ============================================

  const projectManagerMenu: SidebarGroup[] = [
    {
      title: "OVERVIEW",
      items: [
        {
          name: "Overview",
          path: `${workspaceBasePath}/project-manager/overview`,
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "PROJECT MANAGEMENT",
      items: [
        {
          name: "Projects",
          path: `${workspaceBasePath}/project-manager/projects`,
          icon: FolderKanban,
        },
        {
          name: "Teams",
          path: `${workspaceBasePath}/project-manager/teams`,
          icon: Users,
        },
      ],
    },
    {
      title: "TASK MANAGEMENT",
      items: [
        {
          name: "All Tasks",
          path: `${workspaceBasePath}/project-manager/tasks`,
          icon: ListTodo,
        },
      ],
    },
    // {
    //   title: "REPORTS",
    //   items: [
    //     {
    //       name: "Project Reports",
    //       path: `${workspaceBasePath}/project-manager/reports`,
    //       icon: ChartNoAxesCombined,
    //     },
    //   ],
    // },
    {
      title: "COLLABORATION",
      items: [
        {
          name: "Project Chat",
          path: `${workspaceBasePath}/project-manager/chat`,
          icon: MessageCircle,
        },
        {
          name: "Notifications",
          path: `${workspaceBasePath}/project-manager/notifications`,
          icon: Bell,
        },
      ],
    },
  ];

  // ============================================
  // FINAL MENUS
  // ============================================

  const finalOwnerMenu: SidebarGroup[] = [
    ...ownerMenu,
    ...commonMenu,
  ];

  const finalAdminMenu: SidebarGroup[] = [
    ...adminMenu,
    ...commonMenu,
  ];

  const finalTeamLeadMenu: SidebarGroup[] = [
    ...teamLeadMenu
  ];

  const finalDeveloperMenu: SidebarGroup[] = [
    ...developerMenu
  ];

  const finalTesterMenu: SidebarGroup[] = [
    ...testerMenu
  ];

  const finalProjectManagerMenu: SidebarGroup[] = [
    ...projectManagerMenu
  ];

  // ============================================
  // ROLE-BASED NAVIGATION
  // ============================================

  const roleMenus: Record<string, SidebarGroup[]> = {
    "organization-owner": finalOwnerMenu,
    "organization-admin": finalAdminMenu,
    "team-lead": finalTeamLeadMenu,
    developer: finalDeveloperMenu,
    tester: finalTesterMenu,
    "project-manager": finalProjectManagerMenu,
  };

  // If a regular member has not selected a workspace,
  // show only their account and security menu.
  const navigation = role
    ? roleMenus[role] ?? commonSeletedMenu
    : commonSeletedMenu;

  // ============================================
  // DASHBOARD PATH
  // ============================================

  const dashboardPath = isOrganizationAdmin
    ? `${basePath}/${organizationRole.replace(
        "organization-",
        ""
      )}/overview`
    : workspaceId && workspaceRole
      ? `${workspaceBasePath}/${workspaceRole}/overview`
      : `${basePath}/workspaces`;

  // ============================================
  // LOGOUT
  // ============================================

  const handleLogout = async () => {
    try {
      disconnectSocket()
      await dispatch(logout()).unwrap();

      router.push("/login");
    } catch (error) {
      toast.error(error as string);
    }
  };

  // ============================================
  // MEMBERSHIP LOADING AND ERROR
  // ============================================

  const isMembershipLoading =
    organizationLoading ||
    (
      !organizationLoading &&
      !isOrganizationAdmin &&
      Boolean(workspaceId) &&
      workspaceLoading
    );

  const hasMembershipError =
    organizationError ||
    (
      !isOrganizationAdmin &&
      Boolean(workspaceId) &&
      workspaceError
    );

  const hasNoOrganizationMembership =
    !organizationLoading && !organizationRole;

  const hasNoWorkspaceMembership =
    !organizationLoading &&
    !isOrganizationAdmin &&
    Boolean(workspaceId) &&
    !workspaceLoading &&
    !workspaceRole;

  // ============================================
  // HYDRATION CHECK
  // ============================================

  if (!mounted) {
    return (
      <aside className="hidden h-full w-64 shrink-0 items-center justify-center border-r border-sidebar-border bg-sidebar md:flex">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
      </aside>
    );
  }

  // ============================================
  // AUTHENTICATION CHECK
  // ============================================

  if (!accessToken) {
    return null;
  }

  // ============================================
  // MEMBERSHIP LOADING
  // ============================================

  if (isMembershipLoading) {
    return (
      <aside className="hidden h-full w-64 items-center justify-center border-r border-sidebar-border bg-sidebar md:flex">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
      </aside>
    );
  }

  // ============================================
  // MEMBERSHIP ERROR
  // ============================================

  if (
    hasMembershipError ||
    hasNoOrganizationMembership ||
    hasNoWorkspaceMembership
  ) {
    return (
      <aside className="hidden h-full w-64 flex-col items-center justify-center border-r border-sidebar-border bg-sidebar px-5 text-center md:flex">
        <p className="text-sm font-medium text-sidebar-foreground">
          Unable to load membership.
        </p>

        <p className="mt-2 text-xs text-muted-foreground">
          Please refresh or check your organization and workspace access.
        </p>
      </aside>
    );
  }

  // ============================================
  // SIDEBAR UI
  // ============================================

  return (
    <>
      {/* DESKTOP SIDEBAR */}

      <aside className="hidden h-full w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
        <div className="flex h-19 shrink-0 items-center border-b border-sidebar-border px-5">
          <Logo dashboardPath={dashboardPath} />
        </div>

        <NavigationItems
          navigation={navigation}
          pathname={pathname}
        />

        <div className="shrink-0 border-t border-sidebar-border p-4">
          <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/50 p-3">
            <p className="text-xs font-semibold text-sidebar-foreground">
              Organization Workspace
            </p>

            <Button
              variant="ghost"
              className="w-full cursor-pointer justify-start gap-3 text-red-500 hover:bg-red-500/10 hover:text-red-500"
              onClick={handleLogout}
            >
              <LogOut size={18} />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </aside>

      {/* MOBILE MENU BUTTON */}

      <button
        type="button"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open sidebar"
        aria-expanded={isMobileOpen}
        className="fixed left-4 top-3 z-60 flex h-10 w-10 items-center justify-center rounded-lg border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-md transition hover:bg-sidebar-accent md:hidden"
      >
        <Menu size={22} />
      </button>

      {/* MOBILE SIDEBAR DRAWER */}

      {isMobileOpen && (
        <div className="fixed inset-0 z-70 md:hidden">
          <button
            type="button"
            aria-label="Close sidebar overlay"
            onClick={() => setIsMobileOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/60 backdrop-blur-[2px]"
          />

          <aside className="absolute inset-y-0 left-0 flex w-70 max-w-[85vw] flex-col border-r border-sidebar-border bg-sidebar shadow-2xl">
            <div className="flex h-19 shrink-0 items-center justify-between border-b border-sidebar-border px-5">
              <Logo
                dashboardPath={dashboardPath}
                onClick={() => setIsMobileOpen(false)}
              />

              <button
                type="button"
                onClick={() => setIsMobileOpen(false)}
                aria-label="Close sidebar"
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-sidebar-accent hover:text-sidebar-foreground"
              >
                <X size={21} />
              </button>
            </div>

            <NavigationItems
              navigation={navigation}
              pathname={pathname}
            />

            <div className="shrink-0 border-t border-sidebar-border p-4">
              <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/50 p-3">
                <p className="text-xs font-semibold text-sidebar-foreground">
                  Organization Workspace
                </p>

                <Button
                  variant="ghost"
                  className="w-full cursor-pointer justify-start gap-3 text-red-500 hover:bg-red-500/10 hover:text-red-500"
                  onClick={handleLogout}
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;
