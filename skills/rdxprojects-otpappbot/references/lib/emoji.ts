/**
 * Generated from Telegram pack "RDXProjects // @OtpAppBot" (37 emoji). Do not edit by hand.
 *
 * Rendering requires parse_mode=HTML. Custom emoji display only when sent
 * from a Telegram Premium account (or an eligible channel), not via a
 * regular bot through the Bot API.
 */

/** Maps a fallback character to the custom emoji IDs that use it. */
export const EMOJI: Record<string, readonly string[]> = {
  "🔐": ["5240103501211674564", "5242693692908677585"],
  "⚙️": ["5240134682674243950", "5242336574967950421", "5417870367937044738"],
  "🤝": ["5242205286407644954", "5418092636789580962", "5420117816948858963"],
  "📊": ["5242234586674538570", "5242467464096294884", "5417865518918967530"],
  "❓": ["5242296228045172938", "5242378034287256967", "5418222525190544854"],
  "⚡️": ["5242324690793442200", "5242540547259803080", "5418024230845456230"],
  "🔑": ["5242332219871112641", "5242509657855008957", "5418263842775936080"],
  "📈": ["5242362430671072990", "5242616739979633847", "5418048978447016995"],
  "🚩": ["5242380156001100199", "5242586546359545297"],
  "👤": ["5242451667206580658", "5242694431643054478", "5418148939515862086"],
  "💳": ["5242534349621995953", "5242716280141686126", "5420243822699391210"],
  "💬": ["5242562619096739338", "5418207441265401551", "5420376502829100786"],
  "📋": ["5418139937264411251", "5420256694716374851"],
  "🔏": ["5420607507645114882"],
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Returns the <tg-emoji> HTML tag for parse_mode=HTML messages. */
export function tgEmoji(id: string, fallback: string): string {
  return `<tg-emoji emoji-id="${id}">${escapeHtml(fallback)}</tg-emoji>`;
}
