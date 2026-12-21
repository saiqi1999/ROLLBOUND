// One alternate silhouette per tag, in a 16-unit coordinate system.
const paths={
 remove:'M4 4L12 12M4 12L12 4',
 corner:'M2 5V2H5M11 2H14V5M2 11V14H5M11 14H14V11',
 center:'M8 1V5M1 8H5M8 15V11M15 8H11M5 5H11V11H5Z',
 double:'M3 3L7 8L3 13M9 3L13 8L9 13',
 triple:'M2 3L5 8L2 13M7 3L10 8L7 13M12 3L15 8L12 13',
 clone:'M6 5V2H14V11H11M2 5H10V14H2Z',
 lifesteal:'M8 1L13 9V12L11 14H5L3 12V9ZM6 10H10M8 8V12',
 shield:'M8 2L14 4V9L8 14L2 9V4ZM8 3V13',
 growth:'M8 14V8L3 7L1 3L6 4L8 8L10 3L15 2L13 7L8 9',
 team:'M2 14V9H5V6H11V9H14V14ZM8 2V3M2 5V6M14 5V6',
 poisonBurst:'M5 11L2 9V5L5 2H11L14 5V9L11 11V14H5ZM5 7H6M10 7H11M8 12V14',
 midas:'M5 2H11L14 5V11L11 14H5L2 11V5ZM8 5V11M5 8H11',
 sacrifice:'M2 8L5 11H11L14 8M8 11V14M5 14H11M8 1L10 5L8 7L6 5Z',
 midasBomb:'M5 5H10L13 8V11L10 14H5L2 11V8ZM9 5L11 2H13M6 8H8',
 mutate:'M2 5H13L10 2M13 11H2L5 14M6 5L10 11',
 lock:'M3 7H13V14H3ZM5 7V4L7 2H9L11 4V7M8 10V11'
}
export function rune(key,t){
 const d=paths[key],two=t.motif===2
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="'+d+'" stroke="#211526" stroke-width="3.6" fill="none"/><path d="'+d+'" stroke="'+t.color+'" stroke-width="1.7" fill="'+(two?'#aa3545':'none')+'"/></svg>')
}
