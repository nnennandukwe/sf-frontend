import React from "react";
import { fireEvent, render } from "@testing-library/react";
import ContactAvatar from "@/components/contacts/ContactAvatar";
import { makeContact } from "../mocks/handlers";

describe("ContactAvatar", () => {
  it("renders a stable generated image for the contact", () => {
    const { container } = render(
      <ContactAvatar contact={makeContact()} size="lg" />,
    );

    const source = decodeURIComponent(
      container.querySelector("img")!.getAttribute("src")!,
    );
    expect(source).toContain("https://api.dicebear.com/9.x/personas/png");
    expect(source).toContain("seed=contact-1");
    expect(source).not.toContain("ada@example.com");
  });

  it("falls back to initials when the image cannot load", () => {
    const { container, getByText } = render(
      <ContactAvatar contact={makeContact()} />,
    );

    fireEvent.error(container.querySelector("img")!);

    expect(container.querySelector("img")).toBeNull();
    expect(getByText("AL")).toBeInTheDocument();
  });
});
