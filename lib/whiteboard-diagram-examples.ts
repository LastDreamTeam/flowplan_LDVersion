// Sample diagrams of the whiteboard import dialog (#774). Keep the diagram
// syntax and IDs separate from the labels translated for each example.
import type { DiagramSource } from "./whiteboard-diagram-import";

// Not { de, en }: the samples are code, not catalogue texts (scripts/i18n.mjs).
type Example = { source: DiagramSource; german: string; english: string; chinese: string };
export const DIAGRAM_EXAMPLES: Record<string, Example> = {
  flowchart: {
    source: "mermaid",
    german: "flowchart TD\n  A([Start]) --> B[Antrag prüfen]\n  B --> C{Vollständig?}\n  C -->|Ja| D[Freigeben]\n  C -->|Nein| E[Nachfragen]\n  E --> B\n  D --> F([Ende])",
    english: "flowchart TD\n  A([Start]) --> B[Review request]\n  B --> C{Complete?}\n  C -->|Yes| D[Approve]\n  C -->|No| E[Ask for details]\n  E --> B\n  D --> F([Finish])",
    chinese: "flowchart TD\n  A([开始]) --> B[审核申请]\n  B --> C{材料齐全？}\n  C -->|是| D[批准]\n  C -->|否| E[请申请人补充材料]\n  E --> B\n  D --> F([结束])",
  },
  sequence: {
    source: "mermaid",
    german: "sequenceDiagram\n  actor K as Kunde\n  participant S as Shop\n  K->>S: Bestellung\n  S-->>K: Bestätigung",
    english: "sequenceDiagram\n  actor C as Customer\n  participant S as Shop\n  C->>S: Order\n  S-->>C: Confirmation",
    chinese: "sequenceDiagram\n  actor C as 顾客\n  participant S as 商店\n  C->>S: 提交订单\n  S-->>C: 确认订单",
  },
  class: {
    source: "mermaid",
    german: "classDiagram\n  Tier <|-- Hund\n  Tier : +String name\n  Tier : +fressen()\n  Hund : +bellen()",
    english: "classDiagram\n  Animal <|-- Dog\n  Animal : +String name\n  Animal : +eat()\n  Dog : +bark()",
    chinese: "classDiagram\n  class Animal[\"动物\"]\n  class Dog[\"狗\"]\n  Animal <|-- Dog\n  Animal : +String 名称\n  Animal : +进食()\n  Dog : +吠叫()",
  },
  er: {
    source: "mermaid",
    german: "erDiagram\n  KUNDE ||--o{ BESTELLUNG : gibt\n  BESTELLUNG ||--|{ POSITION : enthält",
    english: "erDiagram\n  CUSTOMER ||--o{ ORDER : places\n  ORDER ||--|{ LINE_ITEM : contains",
    chinese: "erDiagram\n  \"顾客\" ||--o{ \"订单\" : 提交\n  \"订单\" ||--|{ \"订单明细\" : 包含",
  },
  activity: {
    source: "plantuml",
    german: "@startuml\nstart\n:Antrag lesen;\nif (vollständig?) then (ja)\n  :freigeben;\nelse (nein)\n  :nachfragen;\nendif\nstop\n@enduml",
    english: "@startuml\nstart\n:Read request;\nif (complete?) then (yes)\n  :approve;\nelse (no)\n  :ask for details;\nendif\nstop\n@enduml",
    chinese: "@startuml\nstart\n:查看申请;\nif (材料齐全？) then (是)\n  :批准;\nelse (否)\n  :请申请人补充材料;\nendif\nstop\n@enduml",
  },
};

// The example in the interface language ("de", "en", "fr" …).
export function diagramExample(kind: string, language: string): [DiagramSource, string] | null {
  const example = DIAGRAM_EXAMPLES[kind];
  return example ? [example.source, language === "de" ? example.german : language === "zh" ? example.chinese : example.english] : null;
}
