Add-Type -AssemblyName System.Speech

$outDir = "C:\Users\gitta\.claude\projects\Exorcise_6\public\audio"

# List available voices
$tmpSynth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$voices = $tmpSynth.GetInstalledVoices() | ForEach-Object { $_.VoiceInfo.Name }
$tmpSynth.Dispose()
Write-Host "Available voices: $($voices -join ', ')"

# Pick a male and a female voice if possible
$maleVoice   = $voices | Where-Object { $_ -match "David|Mark|Richard|George" } | Select-Object -First 1
$femaleVoice = $voices | Where-Object { $_ -match "Zira|Hazel|Susan|Linda" }   | Select-Object -First 1
$anyVoice    = $voices | Select-Object -First 1

if (-not $maleVoice)   { $maleVoice   = $anyVoice }
if (-not $femaleVoice) { $femaleVoice = $anyVoice }

Write-Host "Narrator voice : $maleVoice"
Write-Host "Draco voice    : $maleVoice"
Write-Host "Ron voice      : $femaleVoice"

function Say {
    param(
        [string]$text,
        [string]$file,
        [string]$voice,
        [int]$rate = -2,
        [int]$vol  = 90,
        [string]$pitchPct = "0%"
    )

    $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
    $synth.Rate   = $rate
    $synth.Volume = $vol
    try { $synth.SelectVoice($voice) } catch { Write-Host "Voice '$voice' unavailable, using default." }
    $synth.SetOutputToWaveFile($file)

    # Use SSML for pitch control
    $ssml = @"
<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US">
  <prosody pitch="$pitchPct">$text</prosody>
</speak>
"@
    try   { $synth.SpeakSsml($ssml) }
    catch { $synth.Speak($text) }   # fallback

    $synth.Dispose()
    $size = (Get-Item $file).Length
    Write-Host "  OK  $(Split-Path $file -Leaf)  ($([math]::Round($size/1KB,1)) KB)"
}

Write-Host "`nGenerating narrator lines..."
# narrator1 – Scene 1, slow and deep (pitch -15%)
Say "Two boys arrived at Hogwarts on the same September night.  One carried the weight of a dynasty.  The other carried the burden of being last." `
    "$outDir\narrator1.wav" $maleVoice -rate -3 -pitchPct "-15%"

# narrator2 – Scene 2
Say "Draco believed in power.  Ron believed in love as a weapon." `
    "$outDir\narrator2.wav" $maleVoice -rate -3 -pitchPct "-15%"

# narrator3 – Scene 3 part 1
Say "When the smoke cleared, neither boy had become what the world expected." `
    "$outDir\narrator3.wav" $maleVoice -rate -3 -pitchPct "-15%"

# narrator4 – Scene 3 part 2
Say "One found loyalty worth more than legacy.  The other found that doubt had always been a form of courage." `
    "$outDir\narrator4.wav" $maleVoice -rate -3 -pitchPct "-15%"

Write-Host "`nGenerating character dialogue..."
# Draco – cold, deliberate, slightly lower pitch
Say "You are just a blood traitor, Weasley." `
    "$outDir\draco1.wav" $maleVoice -rate -1 -vol 95 -pitchPct "-10%"

# Ron – warm, direct, natural
Say "At least I know what I am fighting for." `
    "$outDir\ron1.wav" $femaleVoice -rate 0 -vol 95 -pitchPct "+5%"

Write-Host "`nAll TTS files generated."
