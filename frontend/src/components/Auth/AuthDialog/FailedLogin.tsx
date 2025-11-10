import { Icon } from "@iconify/react/dist/iconify.js";

// 1. Add props to accept a message
interface FailedLoginProps {
  message: string;
}

export const FailedLogin: React.FC<FailedLoginProps> = ({ message }) => {
  return (
    <>
      <div className="mb-10 text-center mx-auto inline-block bg-error p-3 rounded-md">
        <div className="flex item-center gap-4">
          <Icon icon="carbon:close-filled" className="text-xl bg-error" />
          {/* 2. Use the message prop */}
          <p className="text-sm font-medium">
            {message || "Failed! Login failed."}
          </p>
        </div>
      </div>
    </>
  );
};