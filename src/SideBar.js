import React from "react";

export default function Sidebar() {
    return React.createElement(
        "div",
        { className: "sidebar" },
        React.createElement("h2", null, "Dashboard"),
        React.createElement(
            "ul",
            null,
            ["Inicio", "Reportes", "Usuarios"].map((item, i) =>
                React.createElement("li", { key: i }, item)
            )
        )
    );
}
