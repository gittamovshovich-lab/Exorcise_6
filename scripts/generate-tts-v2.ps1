##############################################################################
# TTS Voice Generator v2
# Voice design based on character references:
#
#   NARRATOR  → Hermione Granger (Emma Watson)
#               Clear, precise, authoritative British RP.
#               Intellectual, measured, never melodramatic.
#               Voice: Zira (female), rate=-2, pitch=+8%
#
#   DRACO     → Tom Felton as Draco Malfoy
#               Cold, crisp, deliberate. Aristocratic British RP.
#               Words chosen like weapons. Quiet cruelty.
#               Voice: David (male), rate=-3, pitch=-10%
#
#   RON       → Rupert Grint as Ron Weasley
#               Warm, slightly rough. Emotionally open.
#               Direct — no time for theatrics.
#               Voice: David (male), rate=-1, pitch=+5%
#
# SSML features used for differentiation:
#   - prosody pitch/rate: sets the baseline voice character
#   - <break> elements: pauses for dramatic weight (narrator > Draco > Ron)
#   - <emphasis> level="strong": key words punched
##############################################################################

Add-Type -AssemblyName System.Speech

$outDir = "C:\Users\gitta\.claude\projects\Exorcise_6\public\audio"

# ── Enumerate available SAPI voices ──────────────────────────────────────────
$tmpSynth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voices   = $tmpSynth.GetInstalledVoices() | ForEach-Object { $_.VoiceInfo.Name }
$tmpSynth.Dispose()
Write-Host "Available voices: $($voices -join ', ')"

$david = $voices | Where-Object { $_ -match "David" }  | Select-Object -First 1
$zira  = $voices | Where-Object { $_ -match "Zira"  }  | Select-Object -First 1
if (-not $david) { $david = $voices | Select-Object -First 1 }
if (-not $zira)  { $zira  = $voices | Select-Object -First 1 }

Write-Host "Narrator (Hermione) : $zira"
Write-Host "Draco               : $david"
Write-Host "Ron                 : $david"
Write-Host ""

# ── Core synthesis function ───────────────────────────────────────────────────
function Speak-SSML {
    param(
        [string]$ssml,
        [string]$outFile,
        [string]$voice,
        [int]$rate   = -1,
        [int]$volume = 95
    )
    $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
    $synth.Rate   = $rate
    $synth.Volume = $volume
    try { $synth.SelectVoice($voice) } catch { }
    $synth.SetOutputToWaveFile($outFile)
    try   { $synth.SpeakSsml($ssml) }
    catch {
        # Strip SSML if not supported, speak plain text
        $plain = $ssml -replace '<[^>]+>', ' ' -replace '\s+', ' '
        $synth.Speak($plain.Trim())
    }
    $synth.Dispose()
    $kb = [math]::Round((Get-Item $outFile).Length / 1KB, 1)
    Write-Host "  OK  $(Split-Path $outFile -Leaf)  ($kb KB)"
}

# ── NARRATOR lines ────────────────────────────────────────────────────────────
# Hermione-style: precise, pauses between clauses, measured authority.
# SSML break values tuned for cinematic timing.

$n1_ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-GB">
  <prosody pitch="+8%" rate="x-slow" volume="loud">
    Two boys.
    <break time="700ms"/>
    Two worlds.
    <break time="900ms"/>
    One war
    <break time="400ms"/>
    they never asked for.
  </prosody>
</speak>
"@

$n2_ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-GB">
  <prosody pitch="+8%" rate="x-slow" volume="loud">
    Draco Malfoy was born into <emphasis level="strong">certainty</emphasis>.
    <break time="900ms"/>
    Ron Weasley <emphasis level="strong">chose</emphasis> it.
  </prosody>
</speak>
"@

$n3_ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-GB">
  <prosody pitch="+8%" rate="x-slow" volume="loud">
    When the smoke cleared
    <break time="600ms"/>
    — they both became something
    <break time="500ms"/>
    no one expected.
    <break time="1000ms"/>
    Human.
  </prosody>
</speak>
"@

$n4_ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-GB">
  <prosody pitch="+8%" rate="x-slow" volume="loud">
    Some battles are fought with <emphasis level="strong">wands</emphasis>.
    <break time="900ms"/>
    The hardest ones
    <break time="600ms"/>
    are fought
    <break time="500ms"/>
    within.
  </prosody>
</speak>
"@

Write-Host "Generating narrator (Hermione voice)..."
Speak-SSML $n1_ssml "$outDir\narrator1.wav" $zira -rate -3
Speak-SSML $n2_ssml "$outDir\narrator2.wav" $zira -rate -3
Speak-SSML $n3_ssml "$outDir\narrator3.wav" $zira -rate -3
Speak-SSML $n4_ssml "$outDir\narrator4.wav" $zira -rate -3

# ── DRACO lines ───────────────────────────────────────────────────────────────
# Tom Felton style: very deliberate. Each. Word. Is. A. Choice.
# Lower pitch, slow rate, precise pauses before the key insult.

$d1_ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-GB">
  <prosody pitch="-10%" rate="slow" volume="loud">
    Do you know
    <break time="500ms"/>
    what you are,
    <break time="700ms"/>
    <emphasis level="strong">Weasley</emphasis>?
    <break time="1000ms"/>
    Nothing.
    <break time="600ms"/>
    Just a blood traitor
    <break time="300ms"/>
    in a <emphasis level="strong">borrowed</emphasis> life.
  </prosody>
</speak>
"@

Write-Host "`nGenerating Draco (cold British RP)..."
Speak-SSML $d1_ssml "$outDir\draco1.wav" $david -rate -4

# ── RON lines ─────────────────────────────────────────────────────────────────
# Rupert Grint style: no time for speeches. Short. Direct.
# Warmer register, slightly faster — Ron doesn't over-explain.

$r1_ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-GB">
  <prosody pitch="+5%" rate="medium" volume="loud">
    My life is <emphasis level="strong">mine</emphasis>.
    <break time="700ms"/>
    That's something
    <break time="400ms"/>
    yours
    <break time="300ms"/>
    never was.
  </prosody>
</speak>
"@

Write-Host "`nGenerating Ron (warm British, direct)..."
Speak-SSML $r1_ssml "$outDir\ron1.wav" $david -rate -2

Write-Host "`nAll voice files generated."
