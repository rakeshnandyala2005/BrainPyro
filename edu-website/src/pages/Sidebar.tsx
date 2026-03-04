import React from "react";
import { Link, useParams } from "react-router-dom";

interface Topic {
  name: string;
  id: string;
}

interface SidebarProps {
  topics?: Topic[];
  title?: string;
}

export default function Sidebar({ topics, title }: SidebarProps) {
  const { language } = useParams<{ language: string }>();

  return (
    <aside style={{ width: 300, border: "1px solid #ccc", padding: 10 }}>
      <h3>{title || "Course Navigation"}</h3>
      <ul>
        {topics?.map(({ name, id }) => (
          <li key={id}>
            <Link to={`/tutorial/${language}/${encodeURIComponent(id)}`}>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
