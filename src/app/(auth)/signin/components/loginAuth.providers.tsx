import React from "react";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { Button } from "@/components/my-components/button";

export default function LoginAuthProviders() {
  const oauthProviders = [
    { name: "Google", icon: <FaGoogle size={20} />, onClick: () => {} },
    { name: "GitHub", icon: <FaGithub size={20} />, onClick: () => {} },
  ];

  return (
    <div className="space-y-3">
      {oauthProviders.map((provider) => (
        <Button
          key={provider.name}
          type="button"
          variant="outline"
          size="md"
          leftIcon={provider.icon}
          onClick={provider.onClick}
          className="w-full justify-center"
        >
          Continue with {provider.name}
        </Button>
      ))}
    </div>
  );
}
