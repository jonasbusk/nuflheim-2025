import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import { type AvailableInducement, inducements } from "./data";

function Inducements({
  teamInducements,
  availableInducements,
  setInducement,
  formatCost,
}: {
  teamInducements: Record<keyof typeof inducements, number>;
  availableInducements: AvailableInducement[];
  setInducement: (key: string, value: number) => void;
  formatCost: (cost: number) => string;
}) {
  // Store the state of the inducements dialog
  const [showInducements, setShowInducements] = useState(false);

  function renderTeamInducementsTableRow(inducement: AvailableInducement) {
    if (inducement.key in teamInducements) {
      return (
        <tr key={inducement.key}>
          <td>{inducements[inducement.key]}</td>
          <td>{teamInducements[inducement.key]}</td>
          <td>x</td>
          <td>{formatCost(inducement.cost)}</td>
          <td>{formatCost(teamInducements[inducement.key] * inducement.cost)}</td>
        </tr>
      );
    }
  }

  function renderAvailableInducementsTableRow(inducement: AvailableInducement) {
    return (
      <tr key={inducement.key} className="h-8">
        <td>
          {inducements[inducement.key]} (0-{inducement.max}):
        </td>
        <td>
          <Input
            type="number"
            value={teamInducements[inducement.key] || 0}
            onChange={(e) =>
              setInducement(
                inducement.key,
                Math.min(Math.max(parseInt(e.target.value) || 0, 0), inducement.max),
              )
            }
          />
        </td>
        <td>x</td>
        <td>{formatCost(inducement.cost)}</td>
        <td>{formatCost((teamInducements[inducement.key] || 0) * inducement.cost)}</td>
      </tr>
    );
  }

  return (
    <div id="inducements">
      <div className="flex flex-col gap-4">
        {Object.keys(teamInducements).length > 0 && (
          <table className="inducements-table">
            <tbody>
              {availableInducements.map((i) => {
                return renderTeamInducementsTableRow(i);
              })}
            </tbody>
          </table>
        )}
        <div className="flex justify-center">
          <Button
            variant="outline"
            className="cursor-pointer"
            onClick={() => setShowInducements(true)}
          >
            Inducements
          </Button>
        </div>
      </div>
      <Dialog open={showInducements} onOpenChange={setShowInducements}>
        <DialogContent className="inducements-dialog gap-0">
          <div className="no-scrollbar max-h-[80vh] overflow-y-auto">
            <p className="text-lg font-bold">Available Inducements</p>
            <Separator />
            <table className="inducements-table">
              <tbody>
                {availableInducements.map((i) => {
                  return renderAvailableInducementsTableRow(i);
                })}
              </tbody>
            </table>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Inducements;
