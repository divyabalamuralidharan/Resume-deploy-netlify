import { useEffect, useState } from "react";

interface TypingState {
  text: string;
  cursorVisible: boolean;
}

export const useTypingRole = (
  roles: string[],
  speed = 75,
  pause = 1200,
): TypingState => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const cursorInterval = window.setInterval(() => {
      setCursorVisible((value) => !value);
    }, 500);

    return () => window.clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    if (roles.length === 0) {
      return;
    }

    const currentRole = roles[roleIndex];
    const timeout = window.setTimeout(
      () => {
        if (!deleting && charIndex < currentRole.length) {
          setCharIndex((value) => value + 1);
          return;
        }

        if (!deleting && charIndex === currentRole.length) {
          setDeleting(true);
          return;
        }

        if (deleting && charIndex > 0) {
          setCharIndex((value) => value - 1);
          return;
        }

        setDeleting(false);
        setRoleIndex((value) => (value + 1) % roles.length);
      },
      deleting ? speed / 2 : charIndex === currentRole.length ? pause : speed,
    );

    return () => window.clearTimeout(timeout);
  }, [charIndex, deleting, pause, roleIndex, roles, speed]);

  return {
    text: roles[roleIndex]?.slice(0, charIndex) ?? "",
    cursorVisible,
  };
};
