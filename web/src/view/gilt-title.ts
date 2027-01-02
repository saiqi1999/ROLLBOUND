// Keep the title as text inside the existing semantic heading.
const rule=`<svg aria-hidden="true" viewBox="0 0 164 36" fill="currentColor">
  <path d="M0 18 101 16 120 18 101 20Z M38 13 90 11 113 14 89 13Z M45 23 95 22 77 25Z"/>
  <path fill="none" stroke="currentColor" d="M99 18 130 8 143 18 130 28Z M120 18 130 12 139 18 130 24Z"/>
  <path d="m130 3 2 12 9 3-9 3-2 12-2-12-9-3 9-3Z m21 11 8 4-8 4-6-4Z M88 5l4 2-4 2-5-2Z"/>
 </svg>`
export function giltTitle(text:string){
  return rule+'<span>'+text+'</span>'+rule;
}
