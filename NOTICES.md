# What Axicite is built on

Axicite itself is free to use, all rights reserved ([LICENSE](LICENSE)). It contains the parts below, each under its own licence. In the package for Windows, each Python library brings its own licence text in the folder `libraries`, and Python in the folder `python`.

| Part | Where | Licence |
|---|---|---|
| Python 3.12 | the program | PSF License |
| FastAPI, Starlette, Uvicorn, Pydantic, httpx, onnxruntime, numpy, fastembed, tokenizers, huggingface_hub, pdfplumber, pdfminer.six, pypdf, pypdfium2, Pillow, networkx, PyYAML, cryptography, sqlite-vec and what they need | the program | MIT, BSD, Apache 2.0, MIT-CMU, PSF |
| certifi, tqdm | the program, unchanged | MPL 2.0. Their source is at <https://github.com/certifi/python-certifi> and <https://github.com/tqdm/tqdm> |
| bge-small-en-v1.5 by BAAI, in the ONNX form by Qdrant | the search model | MIT and Apache 2.0 |
| three.js | the website | MIT, below |
| Source Serif 4 | the website and the extension | SIL Open Font License 1.1, below |
| The average brain fsaverage5 of FreeSurfer, as a drawing | the website | FreeSurfer Software License, [NOTICE.txt](engine/axicite/brain/NOTICE.txt) |

## three.js and sqlite-vec

Copyright © 2010-2026 three.js authors

Copyright (c) 2024 Alex Garcia (sqlite-vec)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

## Source Serif 4

Google Inc.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.

## Apache License 2.0

The parts under this licence are unchanged. Its text is at <https://www.apache.org/licenses/LICENSE-2.0> and in the folder of each library.

## Papers in the pictures

The pictures in the README, on the launch page and in the stores show quotes from these papers, a page of one of them, and texts an AI wrote about them. All are under the licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The yellow mark was added. The authors have nothing to do with Axicite.

- Joel Becker, Nate Rush, Elizabeth Barnes, David Rein (2025): [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089)
- James Bono, Alec Xu (2024): [Randomized Controlled Trials for Security Copilot for IT Administrators](https://arxiv.org/abs/2411.01067)
- Zana Buçinca, Maja Barbara Malaya, Krzysztof Z. Gajos (2021): [To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI in AI-assisted Decision-making](https://arxiv.org/abs/2102.09692)
- Georgios P. Georgiou (2025): [ChatGPT produces more “lazy” thinkers: Evidence of cognitive engagement decline](https://arxiv.org/abs/2507.00181)
- Michael C. Horowitz, Lauren Kahn (2023): [Bending the Automation Bias Curve: A Study of Human and AI-based Decision Making in National Security Contexts](https://arxiv.org/abs/2306.16507)
- Sunnie S. Y. Kim, Jennifer Wortman Vaughan, Q. Vera Liao, Tania Lombrozo, Olga Russakovsky (2025): [Fostering Appropriate Reliance on Large Language Models: The Role of Explanations, Sources, and Inconsistencies](https://arxiv.org/abs/2502.08554)
- Elise Paradis and others (2024): [How much does AI impact development speed? An enterprise-based randomized controlled trial](https://arxiv.org/abs/2410.12944)
- Michelle Vaccaro, Abdullah Almaatouq, Thomas Malone (2024): [When combinations of humans and AI are useful: A systematic review and meta-analysis](https://arxiv.org/abs/2405.06087)
