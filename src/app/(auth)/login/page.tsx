"use client";

import { loginSchema } from "@/services/validation/auth.validation";
import { LoginType } from "@/typescript/types/auth.type";
import { yupResolver } from "@hookform/resolvers/yup";
import Image from "next/image";
import { useForm } from "react-hook-form";
import DynamicInput from "@/components/DynamicInput";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { loginInputData } from "@/services/json/inputData/auth.input";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { useRouter } from "next/navigation";
import { login } from "@/store/slices/auth.slice";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import ThemeToggle from "@/components/ThemeToggle";
import { OrganizationMemberInterface } from "@/typescript/interface/organizationMember.interface";

const Login = () => {
  const { loading } = useAppSeletor((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<LoginType>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginType) => {
    console.log("data", data);
    try {
      const response = await dispatch(login({ data })).unwrap();
      let organizationId;
      response?.memberShips?.forEach((member: OrganizationMemberInterface) => {
        organizationId = member.organizationId;
      });
      if (response.success === true) {
        toast.success(response.message);
        reset({
          email: "",
          password: "",
        });
        if (response.isOnboardingRequired) {
          router.push("/onboardingPage");
        } else {
          router.push(`/organization/${organizationId}/overview`);
        }
      }
    } catch (error) {
      toast.error(error as string);
    }
  };
  return (
    <>
      <div className="h-screen overflow-hidden bg-background px-4 py-4 md:py-6">
        <div className="mx-auto grid h-full w-full max-w-6xl grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card shadow-2xl md:grid-cols-2">
          {/* Left Illustration */}
          <div className="relative flex min-h-0 items-center justify-center overflow-hidden bg-secondary">
            <div className="absolute left-10 h-40 w-40 rounded-full bg-primary/15 blur-3xl" />

            <div className="absolute right-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />

            <div className="relative h-full min-h-0 w-full overflow-hidden">
              <Image
                src="/images/login.png"
                alt="DevSphere collaboration"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Login Form */}
          <div className="flex min-h-0 items-center justify-center overflow-hidden bg-background p-5 md:p-8 lg:p-10">
            <Card
              className="
          w-full
          max-w-md
          border-border
          bg-card
          p-5
          shadow-2xl
          [&_input]:h-12
        "
            >
              <CardHeader className="space-y-2">
                <CardTitle className="text-2xl flex flex-row gap-2 font-semibold text-card-foreground">
                  Login to your account
                  <ThemeToggle />
                </CardTitle>

                <CardDescription className="text-muted-foreground">
                  Enter your email below to login to your account
                </CardDescription>

                <CardAction>
                  <Link
                    href="/register"
                    className="text-sm font-medium text-primary transition-colors hover:text-accent-foreground"
                  >
                    Sign Up
                  </Link>
                </CardAction>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="flex flex-col gap-4">
                    {loginInputData.map((input) => (
                      <DynamicInput<LoginType>
                        key={input.name}
                        label={input.label}
                        register={register}
                        name={input.name}
                        placeholder={input.placeholder}
                        type={input.type}
                        loading={loading.login}
                        error={errors[input.name]?.message}
                        required={input.required}
                        Icon={input.icon}
                      />
                    ))}
                  </div>

                  {/* {error.login && (
              <p className="text-center text-destructive text-sm">
                {error.login}
              </p> */}
                  {/* )} */}

                  <Button
                    type="submit"
                    disabled={loading.login}
                    className="h-12 w-full cursor-pointer bg-primary font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90"
                  >
                    {loading.login ? <Spinner /> : "Login"}
                  </Button>
                </form>

                <div className="mt-5 text-center">
                  <Link
                    href="/forgot-password"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    Forgot your Password?
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
