export interface KnownIssue {
	title: string;
	reported: string;
	description: string;
	workaround: string;
	expectedResolution: string;
	resolved: string;
}

// Shared by known-issues.astro (resolved === 'Pending') and
// resolved-issues.astro (everything else). Add new issues here as
// 'Pending' with a real expectedResolution; once fixed, set `resolved`
// to the build/date it shipped in and it moves to the Resolved page
// automatically -- no need to touch either page.
export const issues: KnownIssue[] = [
	{
		title: 'Changing the in-app language can cause GeoNap to close unexpectedly',
		reported: '11-Sep-2026',
		description:
			'In some cases, changing GeoNap\'s language in Settings can cause the app to close unexpectedly instead of applying the new language right away.',
		workaround:
			'Simply reopen GeoNap — your newly selected language will already be applied, and nothing else is affected.',
		expectedResolution: 'N/A',
		resolved: 'Build 1.180.20260911',
	},
	{
		title: 'GeoNap may close unexpectedly during an automatic calendar scan',
		reported: '11-Sep-2026',
		description:
			'If Calendar Scanning is turned on with Scan Mode set to Automatic, GeoNap can occasionally close unexpectedly in the background while a scheduled scan runs. This only happens while GeoNap is not the active app on screen.',
		workaround:
			'Reopen GeoNap. Your alarms, settings, and any previously found calendar scan results are unaffected.',
		expectedResolution: 'N/A',
		resolved: 'Build 1.180.20260911',
	},
	{
		title: 'Duplicate Live Activity cards may appear on Lock Screen for the same alarm',
		reported: '24-Aug-2026',
		description:
			'For Platinum-tier users with Live Activity / Dynamic Island enabled, an active alarm can occasionally show two Live Activity cards on the Lock Screen instead of one, each with a slightly different distance-remaining value. This can happen if the app is closed and then reopened in the background (for example, by an incoming location update) while an alarm is already being tracked.',
		workaround:
			'This is cosmetic — your alarm still fires correctly either way. You can swipe away the extra card, or just ignore it; it will clear on its own once the alarm fires or is turned off. You can also clear it directly from GeoNap: go to Settings → Support → Clear Stale Notifications, which removes any leftover Live Activity or notification that no longer matches an alarm in your list.',
		expectedResolution: 'N/A',
		resolved: 'Build 1.170.20260821',
	},
	{
		title: 'Arrival alarm audio plays through phone speaker instead of connected Bluetooth headphones',
		reported: '22-Aug-2026',
		description:
			'When an arrival alarm (Location or Transit) fires while your iPhone is connected to Bluetooth headphones or earbuds, the alarm notification appears correctly, but the alarm sound plays out loud from your iPhone\'s built-in speaker rather than through your headphones.',
		workaround:
			'There isn\'t a workaround, because this isn\'t a GeoNap issue — it\'s how iOS handles alarms system-wide. Apple\'s built-in Clock app behaves the same way: alarms always play through the iPhone\'s speaker, even with Bluetooth headphones connected, so you\'re guaranteed to hear the alert even if your headphones are out of your ears, powered off, or out of range. GeoNap\'s alarms are built on Apple\'s own AlarmKit framework specifically so they behave exactly like a native Clock alarm, including this safety behavior.',
		expectedResolution: 'N/A',
		resolved: 'Build 1.170.20260821',
	},
];
