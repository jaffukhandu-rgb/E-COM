export interface FrameSequence { directory: string; count: number; width: number; height: number }
export const DESKTOP_SEQUENCE: FrameSequence = {directory:"desktop",count:124,width:1260,height:720};
export const MOBILE_SEQUENCE: FrameSequence = {directory:"mobile",count:62,width:672,height:576};
export function frameUrl(sequence: FrameSequence,index: number) {
  return "/images/hero/" + sequence.directory + "/frame-" + String(index).padStart(3,"0") + ".webp";
}
export function frameIndex(progress: number,count: number) {
  return Math.round(Math.max(0,Math.min(1,progress))*(count-1));
}
