"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { registerSchema } from "@/services/validation/auth.validation";
import { RegisterFormType, RegisterType } from "@/typescript/types/auth.type";
import { registerInputData } from "@/services/json/inputData/auth.input";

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
import { useManageReducer } from "@/hooks/useManageReducer";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useAppDispatch, useAppSeletor } from "@/services/helper/redux";
import { registerThunk } from "@/store/slices/auth.slice";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import ThemeToggle from "@/components/ThemeToggle";

const Register = () => {
  const { state, dispatch: reducerDispatch } = useManageReducer();
  const { loading } = useAppSeletor((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    handleSubmit,
    register,
    reset,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormType>({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      profile_image: null,
    },
  });

  const onSubmit = async (data: RegisterFormType) => {
    console.log("data", data);
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("phone", data.phone);
    formData.append("password", data.password);
    if (data.profile_image) {
      formData.append("profile_image", data.profile_image);
    }
    try {
      const response = await dispatch(
        registerThunk({ data: formData }),
      ).unwrap();
      console.log("response", response);
      if (response.success === true) {
        toast.success(response.message);
        router.push("/verify-email");
        reducerDispatch({
          type: "SET_PREVIEW_IMAGE",
          payload: null,
        });
        reset({
          name: "",
          email: "",
          phone: "",
          password: "",
        });
      }
    } catch (error) {
      toast.error(error as string);
    }
  };

  return (
    <div className="h-dvh w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto flex h-full w-full max-w-[1600px] min-h-0 items-center justify-center gap-6 px-4 py-4 lg:gap-8 lg:px-12">
        {/* Left Illustration */}
        <div className="relative hidden h-full min-h-0 flex-1 overflow-hidden rounded-2xl lg:flex">
          <Image
            src="/images/register3.png"
            alt="DevSphere collaboration illustration"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-background/95 via-background/40 to-background/10" />

          {/* Content Over Image */}
          <div className="relative z-10 flex w-full flex-col items-center justify-end px-8 pb-16 text-center xl:px-14">
            <h1 className="text-4xl font-bold tracking-tight xl:text-5xl">
              Build. Collaborate. Grow.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-7 text-foreground/80">
              Bring your team together, manage projects, track progress, and
              turn great ideas into successful products.
            </p>

            <div className="mt-8 flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-primary" />
              <span className="h-1.5 w-3 rounded-full bg-accent" />
              <span className="h-1.5 w-3 rounded-full bg-muted" />
            </div>
          </div>
        </div>

        {/* Register Card */}
        <div className="flex h-full min-h-0 w-full max-w-137.5 shrink-0 items-center justify-center">
          <Card className="flex h-full max-h-[900px] min-h-0 w-full flex-col overflow-hidden border-border bg-card p-4 shadow-2xl sm:p-6">
            {/* Fixed Header */}
            <CardHeader className="shrink-0 space-y-2 px-0">
              {/* Logo */}
              <div className="mb-1 flex items-center gap-3">
                <Image
                  src="/images/logo.png"
                  height={48}
                  width={48}
                  alt="DevSphere logo"
                  priority
                  className="size-12 object-contain rounded-xl"
                />

                <span className="text-2xl font-bold tracking-wide">
                  DevSphere
                </span>
                <ThemeToggle />
              </div>

              <CardTitle className="text-2xl font-bold">
                Create your account
              </CardTitle>

              <CardDescription>
                Join DevSphere and start building something amazing with your
                team.
              </CardDescription>

              <CardAction>
                <span className="text-sm text-muted-foreground">
                  Already a member?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-primary transition-colors hover:text-accent"
                  >
                    Sign in
                  </Link>
                </span>
              </CardAction>
            </CardHeader>

            {/* Scrollable Form Area */}
            <CardContent className="flex min-h-0 flex-1 flex-col overflow-hidden px-0 pt-4">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain pr-2"
              >
                <div className="flex flex-col gap-3">
                  {registerInputData?.map((input) => (
                    <DynamicInput<RegisterType>
                      key={input.name}
                      required={input.required}
                      label={input.label}
                      register={register}
                      placeholder={input.placeholder}
                      loading={loading.register}
                      type={input.type}
                      name={input.name}
                      error={errors[input.name]?.message}
                    />
                  ))}
                </div>

                {/* Profile Image Preview */}
                {state.previewImage && (
                  <div className="flex flex-col items-center justify-center gap-3">
                    <Image
                      src={state.previewImage}
                      alt="Profile preview"
                      height={100}
                      width={100}
                      className="size-16 rounded-full border-2 border-primary/40 object-cover"
                    />

                    <p className="text-sm text-muted-foreground">
                      Profile preview
                    </p>
                  </div>
                )}

                {/* Profile Image Upload */}
                <div className="space-y-2">
                  <Input
                  disabled={loading.register}
                    type="file"
                    accept="image/*"
                    className="h-11 cursor-pointer border-input bg-background text-foreground file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1 file:font-medium file:text-primary hover:border-primary/60 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;

                      if (!file) return;

                      if (file.size > 1 * 1024 * 1024) {
                        toast.error("File size must be less than 1 MB");
                        e.target.value = "";
                        return;
                      }

                      setValue("profile_image", file, {
                        shouldValidate: true,
                      });

                      reducerDispatch({
                        type: "SET_PREVIEW_IMAGE",
                        payload: URL.createObjectURL(file),
                      });
                    }}
                  />

                  <p className="text-xs text-muted-foreground">
                    Maximum image size: 1 MB
                  </p>
                </div>

                <p className="text-xs leading-5 text-muted-foreground">
                  By creating an account, you agree to our{" "}
                  <Link
                    href="/terms"
                    className="text-primary hover:text-accent"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="text-primary hover:text-accent"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>

                <Button
                disabled={loading.register}
                  type="submit"
                  className="h-11 w-full cursor-pointer bg-primary font-semibold text-primary-foreground transition-all hover:bg-primary/90"
                >
                 {loading.register ? <Spinner /> : "Create Account"} 
                </Button>
              </form>

              {/* Fixed Footer */}
              <div className="shrink-0 pt-4 text-center">
                <p className="text-xs text-muted-foreground">
                  © 2026 DevSphere. All rights reserved.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Register;
