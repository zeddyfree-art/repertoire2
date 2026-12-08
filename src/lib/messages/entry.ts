/** One text in every language. `en` is UK English, the app's own; `us` only where US English spells it differently.
 *
 *  In a text: {name} is filled in; {n|one|other} picks a form by whether n is 1; <b>…</b> and <i>…</i> are bold and
 *  italic where the text is shown with rich() (t() leaves them out). */
export interface Entry {
  en: string;
  us?: string;
  es: string;
  nl: string;
}
