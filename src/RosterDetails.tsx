import { type JSX } from "react";

import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { HugeiconsIcon } from "@hugeicons/react";
import { Separator } from "@/components/ui/separator";

import { type Char, type PlayerProfile, type Roster, ANY_TEAM, skills, starPlayers } from "./data";

function RosterDetails({
  roster,
  formatCost,
}: {
  roster: Roster;
  formatCost: (cost: number) => string;
}) {
  /** Check if a player profile is available for the given roster. */
  function playsForRoster(p: PlayerProfile, roster: Roster): boolean {
    return (roster.playerProfiles.includes(p) ||
      p.playsFor?.includes(ANY_TEAM) ||
      p.playsFor?.some((x) => roster.leagues.includes(x)) ||
      p.playsFor?.some((x) => roster.specialRules.includes(x)) ||
      p.playsFor?.some((x) => roster.favouredOf.includes(x))) as boolean;
  }

  // Get all available star players for the roster
  const availableStarPlayers = starPlayers.filter((p) => playsForRoster(p, roster));

  function renderChar(profile: PlayerProfile, char: Char): string {
    if (char === "ma") {
      return profile.ma + "";
    } else if (char === "st") {
      return profile.st + "";
    } else if (char === "ag") {
      return profile.ag + "+";
    } else if (char === "pa") {
      return profile.pa ? profile.pa + "+" : "-";
    } else if (char === "av") {
      return profile.av + "+";
    } else {
      return ""; // Should never happen
    }
  }

  function renderSkills(profile: PlayerProfile): JSX.Element {
    if (profile.skills.length > 0 || profile.specialRule) {
      // Add profile skills to the list
      const result = profile.skills.map((s) => (
        <span key={s} className="skill-default">
          {skills[s]}
        </span>
      ));
      // Add special rule to the list if present
      if (profile?.specialRule) {
        result.push(
          <span key="s" className="skill-special">
            {profile.specialRule}
          </span>,
        );
      }
      return <>{result.flatMap((s, i) => (i > 0 ? [", ", s] : [s]))}</>;
    } else {
      return <>None</>;
    }
  }

  return (
    <div id="roster-details">
      <p className="text-lg font-bold">{roster.name} Roster</p>
      <Separator />
      <p>
        <span className="font-bold">Leagues:</span> {roster.leagues.join(", ")}.
      </p>
      <p>
        <span className="font-bold">Special Rules:</span> {roster.specialRules.join(", ") || "None"}
        . <span className="font-bold">Favoured of:</span> {roster.favouredOf.join(", ") || "None"}.
      </p>
      <p>
        <span className="font-bold">Team Re-Rolls:</span> {formatCost(roster.costOfReRolls)}.{" "}
        <span className="font-bold">Apothecary:</span> {roster.apothecaryAllowed ? "Yes" : "No"}.
      </p>
      <Separator />
      <table>
        <thead>
          <tr>
            <th className="w-50 text-left" title="Player Position">
              Position
            </th>
            <th className="w-5 text-center" title="Move Allowance">
              MA
            </th>
            <th className="w-5 text-center" title="Strength">
              ST
            </th>
            <th className="w-5 text-center" title="Agility">
              AG
            </th>
            <th className="w-5 text-center" title="Passing Ability">
              PA
            </th>
            <th className="w-8 text-center" title="Armour Value">
              AV
            </th>
            <th className="text-left" title="Skills and Traits">
              Skills & Traits
            </th>
            <th className="w-10 text-center" title="Primary skill access">
              P
            </th>
            <th className="w-10 text-center" title="Secondary skill access">
              S
            </th>
            <th className="w-20 text-center" title="Cost to hire">
              Cost
            </th>
          </tr>
        </thead>
        <tbody>
          {roster.playerProfiles.map((profile) => (
            <tr key={profile.position}>
              <td className="text-left">
                {profile.position} (0-{profile.qty})
                <div className="keywords">{profile?.keywords.join(", ")}</div>
              </td>
              <td className="text-center">{renderChar(profile, "ma")}</td>
              <td className="text-center">{renderChar(profile, "st")}</td>
              <td className="text-center">{renderChar(profile, "ag")}</td>
              <td className="text-center">{renderChar(profile, "pa")}</td>
              <td className="text-center">{renderChar(profile, "av")}</td>
              <td className="text-left player-skills">{renderSkills(profile)}</td>
              <td className="text-center">{profile.primary}</td>
              <td className="text-center">{profile.secondary}</td>
              <td className="text-right">{formatCost(profile.cost)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Collapsible>
        <CollapsibleTrigger
          render={
            // <p className="w-full text-sm font-bold cursor-pointer">Available Star Players</p>
            <Button variant={null} className="text-sm font-bold px-0 cursor-pointer">
              All Available Star Players
              <HugeiconsIcon
                icon={ArrowDown01Icon}
                className="ml-auto group-data-panel-open/button:rotate-180"
              />
            </Button>
          }
        />
        <Separator />
        <CollapsibleContent>
          <table>
            <thead>
              <tr>
                <th className="w-50 text-left" title="Player Name">
                  Name
                </th>
                <th className="w-5 text-center" title="Move Allowance">
                  MA
                </th>
                <th className="w-5 text-center" title="Strength">
                  ST
                </th>
                <th className="w-5 text-center" title="Agility">
                  AG
                </th>
                <th className="w-5 text-center" title="Passing Ability">
                  PA
                </th>
                <th className="w-8 text-center" title="Armour Value">
                  AV
                </th>
                <th className="text-left" title="Skills and Traits">
                  Skills & Traits
                </th>
                <th className="w-20 text-center" title="Cost to hire">
                  Cost
                </th>
              </tr>
            </thead>
            <tbody>
              {availableStarPlayers.map((profile) => (
                <tr key={profile.name} title={"Plays for: " + profile.playsFor?.join(", ")}>
                  <td className="text-left">
                    {profile.name}
                    <div className="keywords">{profile?.keywords.join(", ")}</div>
                  </td>
                  <td className="text-center">{renderChar(profile, "ma")}</td>
                  <td className="text-center">{renderChar(profile, "st")}</td>
                  <td className="text-center">{renderChar(profile, "ag")}</td>
                  <td className="text-center">{renderChar(profile, "pa")}</td>
                  <td className="text-center">{renderChar(profile, "av")}</td>
                  <td className="text-left player-skills">{renderSkills(profile)}</td>
                  <td className="text-right">{formatCost(profile.cost)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

export default RosterDetails;
