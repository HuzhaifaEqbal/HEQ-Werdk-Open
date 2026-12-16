# الترجمة والمراجعة | Translation and review

## بالعربية

**كيف تُرجمت البيانات.** النص العربي هو الأصل. نصوصنا نحن (العناوين والشروح والأسئلة والملاحظات) تُرجمت إلى الإنجليزية والألمانية والروسية بمساعدة الذكاء الاصطناعي، ثم فُحصت آلياً وروجع جزء منها بشرياً. لذلك يحمل كل ملف مترجم ملاحظة بذلك.

**ما لا يُترجم آلياً أبداً.** معاني الآيات ونصوص الأحاديث لا يترجمها الذكاء الاصطناعي. تُنقل حرفياً من ترجمة منشورة مع مصدرها ونسختها بعد كل نص (QuranEnc.com وHadeethEnc.com، انظر [`sources/islamhouse/`](../sources/islamhouse/)). وحيث لا توجد ترجمة منشورة بتلك اللغة تبقى علامة في مكانها حتى تتوفر:

- `[[quran-meaning:S:A]]` معنى الآية A من السورة S.
- `[[hadith-translation:…]]` ترجمة حديث (مثلاً `nawawi_40_12` أو رقمه في حصن المسلم)، و`?` حين لا يُعرف مرجعه بعد.

تملأ هذه العلامات أداة [`scripts/resolve_islamhouse_markers.cjs`](../scripts/resolve_islamhouse_markers.cjs) من النصوص المنشورة فقط.

**ما يُفحص في كل ملف مترجم:** أنه JSON صالح بترميز UTF-8، وأن مفاتيحه وترتيبها وأطوال مصفوفاته مطابقة للملف العربي، وأن الحقول التي لا تُترجم (المعرّفات والأرقام وأرقام السور والآيات والروابط ونص القرآن العربي) بقيت كما هي.

**البيانات المولّدة.** ما أعدّه نموذج ذكاء اصطناعي من حزم بيانات لا يُنشر كما وصل، بل يُراجع أولاً. ما قبلناه وما غيّرناه وما أوقفناه مسجّل في [`REVIEW_generated_packs_2026-12.md`](REVIEW_generated_packs_2026-12.md).

**وجدت خطأ؟** راسلنا على support@heqwerdk.com وسنصحّحه في الإصدار التالي.

## In English

**How the data was translated.** The Arabic text is the source. Our own texts (titles, explanations, questions, notes) were translated into English, German and Russian with the help of AI, then checked automatically and partly reviewed by people. Every translated file says so.

**What is never machine-translated.** Verse meanings and hadith texts are never translated by AI. They are quoted word for word from a published translation, with its source and version after each text (QuranEnc.com and HadeethEnc.com, see [`sources/islamhouse/`](../sources/islamhouse/)). Where no published translation exists in a language, a marker stays in its place until one does:

- `[[quran-meaning:S:A]]` the meaning of ayah A of surah S.
- `[[hadith-translation:…]]` a hadith translation (for example `nawawi_40_12`, or its number in Hisn al-Muslim); `?` when its reference is not known yet.

[`scripts/resolve_islamhouse_markers.cjs`](../scripts/resolve_islamhouse_markers.cjs) fills these markers from published texts only.

**What is checked in every translated file:** valid UTF-8 JSON; the same keys, key order and array lengths as the Arabic file; and the fields that are not translated (IDs, numbers, surah and ayah numbers, links, the Arabic Quran text) left unchanged.

**Generated data.** Data packs prepared by an AI model are never published as delivered; they are reviewed first. What we kept, changed and held is recorded in [`REVIEW_generated_packs_2026-12.md`](REVIEW_generated_packs_2026-12.md).

**Found a mistake?** Write to support@heqwerdk.com and we will correct it in the next release.
