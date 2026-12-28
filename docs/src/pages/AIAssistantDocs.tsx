import React from "react";
import { Box, Typography } from "@mui/material";
import { DocSection } from "../components/DocSection";
import CodeBlock from "../components/CodeBlock";
import { t } from "../docTokens";

// Read the folder itself so a file added under assets/ai-assistant shows up here
// without a second list to keep in sync.
const files = import.meta.glob("../../../assets/ai-assistant/*.{webp,svg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const assets = Object.entries(files)
  .map(([path, src]) => ({
    file: path.slice(path.lastIndexOf("/") + 1),
    src,
  }))
  .sort((a, b) => a.file.localeCompare(b.file));

const AIAssistantDocs: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        AI Assistant
      </Typography>
      <Typography sx={{ fontSize: 18, lineHeight: 1.6, color: t.textMuted, mb: 4 }}>
        The AI Assistant logos and avatars ship as image files in{" "}
        <code>assets/ai-assistant/</code>: pictures as <code>.webp</code>, and small
        drawings made of shapes, such as the wordmarks, as <code>.svg</code>. Import a file
        by its path; the gallery below is generated from that folder, so it always matches
        what ships.
      </Typography>

      <DocSection
        title="Import"
        description="Import a picture by path. The app bundler emits only the files the app imports."
      >
        <CodeBlock
          code={`import aiAssistantWordmark from '@flipspacesit/fs-ui/assets/ai-assistant/aiAssistantWordmark.svg';
import aiAssistantProfile from '@flipspacesit/fs-ui/assets/ai-assistant/aiAssistantProfile.webp';
import { AI_ASSISTANT_NAME } from '@flipspacesit/fs-ui/brand';

<img src={aiAssistantWordmark} alt={AI_ASSISTANT_NAME} />
<img src={aiAssistantProfile} alt={AI_ASSISTANT_NAME} width={40} height={40} />`}
        />
      </DocSection>

      <DocSection
        title="Gallery"
        description={`${assets.length} files in assets/ai-assistant/.`}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "12px",
          }}
        >
          {assets.map(({ file, src }) => {
            const onDark = file.includes("White");
            return (
              <Box
                key={file}
                className="doc-chrome"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "8px",
                  p: "16px 8px",
                  borderRadius: "10px",
                  border: `1px solid ${t.border}`,
                  backgroundColor: t.surface,
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: 120,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "8px",
                    backgroundColor: onDark ? "#1b1c1e" : "#ffffff",
                    backgroundImage: onDark
                      ? "none"
                      : "radial-gradient(#e6e9f2 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    component="img"
                    src={src}
                    alt={file}
                    sx={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                </Box>
                <Box
                  className="doc-mono"
                  sx={{
                    fontSize: 11,
                    color: t.textMuted,
                    textAlign: "center",
                    wordBreak: "break-word",
                    lineHeight: 1.3,
                  }}
                >
                  {file}
                </Box>
              </Box>
            );
          })}
        </Box>
      </DocSection>
    </Box>
  );
};

export default AIAssistantDocs;
