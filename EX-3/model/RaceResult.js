import { Duration } from "./Duration.js";
/**
 * This class handle a single race time for a given particicpant and sport type
 */
export class RaceResult {

       // TODO
     /**
     * The participants ID.
     * @type {string}
     */
     participantId;

     /**
      * The sport type (e.g., "swimming", "running").
      * @type {string}
      */
     sportType;

     /**
      * The race time.
      * @type {Duration}
      */
     duration;

     /**
      * Creates a new RaceResult object.
      * @param {string} participantId - The participant's ID.
      * @param {string} sportType - The sport type.
      * @param {Duration} duration - The race time.
      */
     constructor(participantId, sportType, duration) {
         this.participantId = participantId;
         this.sportType = sportType;
         this.duration = duration;
     }
 }