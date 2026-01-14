// Source - https://stackoverflow.com/a
// Posted by maximilianvp, modified by community. See post 'Timeline' for change history
// Retrieved 2025-12-18, License - CC BY-SA 4.0

declare namespace Express {
  export interface Request {
    user?: { username: string; id: number; role: string };
  }
}
