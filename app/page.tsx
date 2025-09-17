"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { RefreshCcw } from "lucide-react"
import { MarkdownEditor } from "@/components/markdown-editor"

export default function IntakeScreen() {
  const [caseId, setCaseId] = useState("")
  const [abaClientId, setAbaClientId] = useState("")
  const [assessmentId, setAssessmentId] = useState("")
  const [markdownContent, setMarkdownContent] = useState("## Hello\n\n- World!")

  const handleRefresh = () => {
    // Callback for refresh functionality
    console.log("Refreshing recommendation guidance...")
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Row - Three Input Fields */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="case-id" className="text-sm font-medium">
              Case ID <span className="text-destructive">*</span>
            </Label>
            <Input
              id="case-id"
              placeholder="Enter case id"
              value={caseId}
              onChange={(e) => setCaseId(e.target.value)}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="aba-client-id" className="text-sm font-medium">
              ABA Client ID <span className="text-destructive">*</span>
            </Label>
            <Input
              id="aba-client-id"
              placeholder="Enter aba client id"
              value={abaClientId}
              onChange={(e) => setAbaClientId(e.target.value)}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="assessment-id" className="text-sm font-medium">
              Assessment ID <span className="text-destructive">*</span>
            </Label>
            <Input
              id="assessment-id"
              placeholder="Enter assessment id"
              value={assessmentId}
              onChange={(e) => setAssessmentId(e.target.value)}
              className="w-full"
            />
          </div>
        </div>

        {/* Recommendation Summary Module */}
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <h2 className="text-lg font-semibold">
              Recommendation Summary <span className="text-destructive">*</span>
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRefresh}
              aria-label="Refresh recommendation guidance"
              className="h-8 w-8"
            >
              <RefreshCcw className="h-4 w-4" />
            </Button>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Guidance Text */}
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                The hours above are being recommended and requested due to the following: Include individualized
                information and utilize the checklist below to provide justification.
              </p>

              <ul className="ml-6 space-y-2 list-disc">
                <li>
                  Risks if the client does not receive that dosage of therapy (e.g., is at risk for continued and/or
                  worsened delays if the intensity of therapy is not at the recommended level)
                </li>
                <li>{"Client's age and whether or not they are enrolled in school"}</li>
                <li>Level of functional communication</li>
                <li>
                  {
                    "Vineland results and how far behind client's score is (e.g., X standard deviations below the mean, puts them at Y percentile)"
                  }
                </li>
                <li>
                  Presence or absence of challenging behaviors and whether or not the client poses risks to self or
                  others
                </li>
              </ul>
            </div>

            {/* Markdown Textarea */}
            <div className="space-y-2">
              <Label htmlFor="markdown-textarea" className="text-sm font-medium">
                Additional Notes
              </Label>
              <MarkdownEditor
                value={markdownContent}
                onChange={setMarkdownContent}
                placeholder="Enter your notes here (Markdown supported)..."
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
