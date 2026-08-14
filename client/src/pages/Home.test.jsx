import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, test, expect } from "vitest";
import Home from "./Home";

describe("Home Page", () => {

    test("displays the Introduction heading", () => {

        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        expect(
            screen.getByRole("heading", { name: "Introduction" })
        ).toBeInTheDocument();

    });

});

