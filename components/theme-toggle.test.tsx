import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useTheme } from "next-themes";
import { ThemeToggle } from "./theme-toggle";

const { mockSetTheme } = vi.hoisted(() => ({
  mockSetTheme: vi.fn(),
}));

vi.mock("next-themes", () => ({
  useTheme: vi.fn(),
}));

const mockedUseTheme = vi.mocked(useTheme);

describe("ThemeToggle", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows a button to enable dark theme", () => {
    mockedUseTheme.mockReturnValue({
      resolvedTheme: "light",
      setTheme: mockSetTheme,
    } as unknown as ReturnType<typeof useTheme>);

    render(<ThemeToggle />);

    expect(
      screen.getByRole("button", { name: "Включить тёмную тему" }),
    ).toBeInTheDocument();
  });

  it("switches from light to dark theme", () => {
    mockedUseTheme.mockReturnValue({
      resolvedTheme: "light",
      setTheme: mockSetTheme,
    } as unknown as ReturnType<typeof useTheme>);

    render(<ThemeToggle />);

    fireEvent.click(
      screen.getByRole("button", { name: "Включить тёмную тему" }),
    );

    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });

  it("switches from dark to light theme", () => {
    mockedUseTheme.mockReturnValue({
      resolvedTheme: "dark",
      setTheme: mockSetTheme,
    } as unknown as ReturnType<typeof useTheme>);

    render(<ThemeToggle />);

    fireEvent.click(
      screen.getByRole("button", { name: "Включить светлую тему" }),
    );

    expect(mockSetTheme).toHaveBeenCalledWith("light");
  });
});
