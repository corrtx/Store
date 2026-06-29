"use client";

import { useRouter } from "next/navigation";
import { useStore } from "@/components/store-provider";

export function FollowSellerButton({
  sellerId,
  className = "",
  followingClassName = "",
  idleClassName = ""
}: {
  sellerId: string;
  className?: string;
  followingClassName?: string;
  idleClassName?: string;
}) {
  const router = useRouter();
  const { followedSellers, toggleFollowSeller, isAuthenticated } = useStore();
  const isFollowing = followedSellers.includes(sellerId);

  const handleFollow = () => {
    if (!isAuthenticated) {
      router.push("/profile");
      return;
    }

    toggleFollowSeller(sellerId);
  };

  return (
    <button
      type="button"
      onClick={handleFollow}
      className={`${className} ${isFollowing ? followingClassName : idleClassName}`.trim()}
    >
      {isFollowing ? "Following" : "Follow"}
    </button>
  );
}
