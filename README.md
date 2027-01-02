# Awesome COBOL [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

<p align="center"><a href="https://iladin.github.io/Awesome-COBOL/"><img src="docs/assets/banner.svg" alt="Awesome COBOL: IDENTIFICATION DIVISION. PROGRAM-ID. AWESOME." width="100%"></a></p>

> A curated list of COBOL compilers, tools, libraries, learning resources and communities, from the mainframe to WebAssembly.

COBOL has been running the world's banks, insurers and governments since 1959. This list collects everything you need to write, test, run, understand and modernize it. **Browse it as a searchable site at [iladin.github.io/Awesome-COBOL](https://iladin.github.io/Awesome-COBOL/).**

<sub>213 resources across 16 categories.</sub>

## Contents

- [Compilers and Runtimes](#compilers-and-runtimes)
  - [Open Source](#open-source)
  - [Commercial](#commercial)
  - [Installers and Containers](#installers-and-containers)
- [IDEs and Editors](#ides-and-editors)
- [Language Tooling](#language-tooling)
  - [Parsers and Grammars](#parsers-and-grammars)
  - [Debuggers](#debuggers)
  - [Analysis and Reverse Engineering](#analysis-and-reverse-engineering)
  - [Package Managers](#package-managers)
- [Testing](#testing)
- [Data and Interoperability](#data-and-interoperability)
  - [Copybooks and EBCDIC](#copybooks-and-ebcdic)
  - [Language Bridges](#language-bridges)
- [Databases and Embedded SQL](#databases-and-embedded-sql)
- [Web, Cloud and Serverless](#web-cloud-and-serverless)
- [Mainframe Platform](#mainframe-platform)
  - [Zowe and z/OS DevOps](#zowe-and-zos-devops)
  - [CICS and Transaction Processing](#cics-and-transaction-processing)
  - [Emulators and Hobbyist Mainframes](#emulators-and-hobbyist-mainframes)
  - [Terminals and Fonts](#terminals-and-fonts)
  - [Security](#security)
- [Modernization and AI](#modernization-and-ai)
- [Sample Applications](#sample-applications)
- [Fun and Unusual Projects](#fun-and-unusual-projects)
- [Courses and Tutorials](#courses-and-tutorials)
- [Books](#books)
- [Reference and Standards](#reference-and-standards)
- [Communities](#communities)
- [Related Lists](#related-lists)

## Compilers and Runtimes

*Ways to turn COBOL source into running programs, on mainframes, PCs, the JVM and even the browser.*

### Open Source

- [GnuCOBOL](https://gnucobol.sourceforge.io/) - The free, mature COBOL compiler (formerly OpenCOBOL) that translates COBOL to C and builds with your system C compiler.
- [gcobol (GCC COBOL)](https://gcc.gnu.org/onlinedocs/gcobol/gcobol.html) - The COBOL front end in GCC since 15.1, compiling ISO 2023 COBOL with IBM and Micro Focus extensions straight to native code on 64-bit Linux.
- [GnuCOBOL on SourceForge](https://sourceforge.net/projects/gnucobol/) - Official releases, source tarballs, bug tracker and discussion forums for GnuCOBOL.
- [OCamlPro/gnucobol](https://github.com/OCamlPro/gnucobol) - GitHub mirror of the GnuCOBOL SourceForge repository, handy for browsing, forking and CI.
- [opensource COBOL 4J](https://github.com/opensourcecobol/opensourcecobol4j) - Compiler that translates COBOL to Java so programs run on any JVM.
- [opensource COBOL](https://github.com/opensourcecobol/opensource-cobol) - OpenCOBOL-based compiler extended with Japan-specific features, translating COBOL to C.
- [Cobweb](https://github.com/cloudflare/cobweb) - COBOL to WebAssembly compiler from Cloudflare, built on GnuCOBOL and Emscripten.
- [Otterkit](https://github.com/otterkit/otterkit-cobol) - Standard COBOL 2023 compiler for 64-bit environments targeting .NET (archived).
- [CobolScript](https://github.com/ajlopez/CobolScript) - Experimental COBOL compiler to JavaScript.
- [Ferrobol](https://github.com/cobolverse/ferrobol) - A COBOL compiler in Rust with a bytecode VM and a Cranelift backend that builds standalone Windows x64 executables with no runtime.
- [ourobol](https://github.com/cobolverse/ourobol) - A self-hosting COBOL compiler written in COBOL that emits C; gcobol and GnuCOBOL bootstraps produce byte-identical output.
- [cobasm](https://github.com/cobolverse/cobasm) - A COBOL compiler in one Python file that writes commented x86-64 assembly for Linux; its programs are static binaries with no C library.
- [cobqed](https://github.com/cobolverse/cobqed) - A COBOL compiler with a Coq proof that the x86-64 program it makes does what the source says, from the text to the bytes of the file.
- [cobol2rust](https://github.com/cobolverse/cobol2rust) - A COBOL-to-Rust transpiler in one dependency-free Python file, with a feature audit checked against GnuCOBOL and a browser playground.
- [cobgl](https://github.com/cobolverse/cobgl) - A COBOL compiler whose OBJECT-COMPUTER is the GPU.
- [COBOL++ (cobolpp)](https://github.com/cobolverse/cobolpp) - Goroutines, channels and pattern matching for COBOL, translated to plain COBOL.

### Commercial

- [IBM Enterprise COBOL for z/OS](https://www.ibm.com/products/cobol-compiler-zos) - IBM's flagship optimizing COBOL compiler for the mainframe.
- [Rocket Visual COBOL](https://www.rocketsoftware.com/products/cobol/visual-cobol-personal-edition) - Formerly Micro Focus; COBOL for Windows, Linux, .NET and the JVM, with a free personal edition.
- [IBM COBOL for Linux on x86](https://www.ibm.com/products/cobol-compiler-linux-x86) - IBM's COBOL compiler for Linux on x86, source-compatible with Enterprise COBOL.

### Installers and Containers

- [GnuCOBOL Win32 MinGW](https://github.com/OpenCobolIDE/GnuCOBOL-Win32-MinGW) - Prebuilt GnuCOBOL binaries for Windows.
- [setup-cobol-action](https://github.com/fabasoad/setup-cobol-action) - GitHub Action that installs GnuCOBOL for CI pipelines.
- [gnucobol-docker](https://github.com/OlegKunitsyn/gnucobol-docker) - Docker image with GnuCOBOL ready to compile.
- [docker-gnucobol](https://github.com/morecobol/docker-gnucobol) - Docker container with GnuCOBOL prebuilt.
- [oc-dockerfile](https://github.com/opensourcecobol/oc-dockerfile) - Development environment with opensource COBOL and Open COBOL ESQL.
- [gcobol-docker](https://github.com/cobolverse/gcobol-docker) - A container image with GCC and its COBOL front end, gcobol.

## IDEs and Editors

*Syntax highlighting, language servers and full IDEs, from VS Code to Vim.*

- [COBOL Language Support (Che4z)](https://github.com/eclipse-che4z/che-che4z-lsp-for-cobol) - Language server with autocomplete, highlighting and diagnostics for COBOL and copybooks, used by VS Code and IntelliJ.
- [vscode_cobol (bitlang)](https://github.com/spgennard/vscode_cobol) - Popular VS Code extension for COBOL, JCL and Micro Focus directive files.
- [SuperBOL Studio OSS](https://github.com/OCamlPro/superbol-studio-oss) - VS Code extension and LSP server for GnuCOBOL with debugging and an Emacs mode.
- [IBM Z Open Editor](https://github.com/IBM/zopeneditor-about) - IBM's VS Code extension for Enterprise COBOL, PL/I, HLASM and JCL.
- [Code4z](https://github.com/BroadcomMFD/code4z) - Broadcom's VS Code extension pack for z/OS application developers.
- [COBOL Control Flow](https://github.com/BroadcomMFD/cobol-control-flow) - VS Code extension that draws a graph of a COBOL program's control flow.
- [Code for IBM i](https://github.com/codefori/vscode-ibmi) - VS Code extension for IBM i development, including ILE COBOL.
- [Zowe COBOL Language Support for IntelliJ](https://github.com/zowe/zowe-cobol-language-support-intellij) - COBOL language support plug-in for IntelliJ IDEA.
- [OpenCobolIDE](https://github.com/OpenCobolIDE/OpenCobolIDE) - Simple cross-platform COBOL IDE based on GnuCOBOL (archived, still widely used).
- [Gix-IDE](https://github.com/mridoni/gix) - IDE for GnuCOBOL with a native debugger, ESQL and REST services.
- [COBOL.vim](https://github.com/Jorenar/COBOL.vim) - Modern COBOL syntax, indent and filetype support for Vim.
- [cobol-mode](https://github.com/emacsmirror/cobol-mode) - Emacs major mode for editing COBOL.
- [cobls](https://github.com/cobolverse/cobls) - A language server for COBOL, for any editor that speaks LSP.

## Language Tooling

*Parsers, grammars, debuggers and analyzers for understanding COBOL code.*

### Parsers and Grammars

- [ProLeap COBOL Parser](https://github.com/uwol/proleap-cobol-parser) - ANTLR4-based COBOL parser that produces an AST and an abstract semantic graph.
- [ProLeap COBOL](https://github.com/uwol/proleap-cobol) - Analyze, execute and transform COBOL, built on the ProLeap parser.
- [TypeCobol](https://github.com/TypeCobolTeam/TypeCobol) - Incremental parser for IBM Enterprise COBOL 6 syntax, plus a typed COBOL extension.
- [Koopa](https://github.com/krisds/koopa) - COBOL parser generator for island-grammar parsing of real-world code.
- [tree-sitter-cobol](https://github.com/yutaro-sakamoto/tree-sitter-cobol) - Tree-sitter grammar for COBOL, for fast editor highlighting and code navigation.
- [tree-sitter-cobol-enterprise](https://github.com/Spantree/tree-sitter-cobol-enterprise) - Tree-sitter grammar for IBM Enterprise COBOL including EXEC CICS and EXEC SQL.
- [go-pic](https://github.com/foundatn-io/go-pic) - Parses COBOL PIC clauses and generates Go structs.
- [cobfront](https://github.com/cobolverse/cobfront) - A COBOL front end in Rust: fixed and free source formats, COPY and REPLACE expansion, a parser and one AST, with a CLI that prints the AST as JSON.

### Debuggers

- [gnucobol-debug](https://github.com/OlegKunitsyn/gnucobol-debug) - VS Code debugger for GnuCOBOL programs.
- [cobgdb](https://github.com/marcsosduma/cobgdb) - Full-screen terminal debugger for GnuCOBOL on Linux and Windows.
- [Debugger for Mainframe](https://github.com/BroadcomMFD/debugger-for-mainframe) - VS Code front end for InterTest for CICS and batch.
- [cobrewind](https://github.com/cobolverse/cobrewind) - A time-travel debugger for COBOL that can step backward.

### Analysis and Reverse Engineering

- [cobol-rekt](https://github.com/avishek-sen-gupta/cobol-rekt) - Toolkit for reverse engineering legacy COBOL: flowcharts, control-flow graphs and more.
- [mapa](https://github.com/cschneid-the-elder/mapa) - Mainframe application portfolio analysis with ANTLR grammars for COBOL, CICS, Db2, IMS and JCL.
- [SonarQube custom rules examples](https://github.com/SonarSource/sonar-custom-rules-examples) - How to write your own SonarQube static analysis rules, including for COBOL.
- [Semgrep rules (akabe1)](https://github.com/akabe1/akabe1-semgrep-rules) - Semgrep rule collection that includes COBOL vulnerability checks.
- [cobredef](https://github.com/cobolverse/cobredef) - A static checker that catches a number read through the wrong REDEFINES view.
- [cobmigrate](https://github.com/cobolverse/cobmigrate) - Finds Micro Focus-only and IBM-only COBOL and rewrites it in portable COBOL.
- [cobsem](https://github.com/cobolverse/cobsem) - A semantic diff for COBOL: says which fields moved, which conditions changed and which programs a copybook change reaches.
- [cobprune](https://github.com/cobolverse/cobprune) - Removes unused data items from COBOL programs without changing the record layout.
- [cobolt](https://github.com/cobolverse/cobolt) - A compiler explorer for COBOL: one program, and what each open COBOL compiler makes of it, side by side and line by line.

### Package Managers

- [COBOLget](https://github.com/OlegKunitsyn/cobolget) - Package manager for GnuCOBOL libraries.
- [cobpkg](https://github.com/cobolverse/cobpkg) - A Cargo-style package manager for COBOL.
- [cobstd](https://github.com/cobolverse/cobstd) - A standard library for COBOL written in COBOL.
- [corn](https://github.com/cobolverse/corn) - One command that builds, tests, measures coverage, lints and debugs COBOL by driving the other cobolverse tools.

## Testing

*Unit tests, terminal automation and test frameworks for COBOL and mainframe apps.*

- [COBOL Check](https://github.com/openmainframeproject/cobol-check) - Open Mainframe Project unit testing framework for COBOL, in a readable test DSL.
- [cobol-unit-test](https://github.com/neopragma/cobol-unit-test) - Unit testing framework and samples for batch COBOL programs (the predecessor of COBOL Check).
- [GCBLUnit](https://github.com/OlegKunitsyn/gcblunit) - Simple unit testing for GnuCOBOL, written in GnuCOBOL.
- [COBOLUnit](https://github.com/gbeine/COBOLUnit) - xUnit-style unit testing framework for OpenCOBOL.
- [Galasa](https://github.com/galasa-dev/galasa) - Open source deep integration test framework for mainframe and hybrid applications.
- [Galasa SimPlatform](https://github.com/galasa-dev/simplatform) - Simulated mainframe banking app with a 3270 interface for practicing test automation.
- [Robot Framework Mainframe 3270 Library](https://github.com/MarketSquare/Robot-Framework-Mainframe-3270-Library) - Drive 3270 terminal screens from Robot Framework tests.
- [tnz](https://github.com/IBM/tnz) - IBM's Python TN3270 library for scripting and automating mainframe screens.
- [unit-testing-cobol](https://github.com/xpmatteo/unit-testing-cobol) - Learning COBOL by practicing test-driven development.
- [cobsmith](https://github.com/cobolverse/cobsmith) - A csmith-style generator in Python that emits random, seed-reproducible COBOL programs that compile with GnuCOBOL, for fuzzing compilers.
- [crustsmith](https://github.com/cobolverse/crustsmith) - A Rust rewrite and superset of cobsmith that generates random, valid COBOL 85/2002/2014 programs for fuzzing compilers and analyzers.
- [COBOL Bench](https://github.com/cobolverse/cobol-bench) - Runtime benchmarks of the programs GnuCOBOL, gcobol, cobol2rust and ferrobol produce, with output checked before timing, OpenTelemetry traces, and a results site.
- [cobexam](https://github.com/cobolverse/cobexam) - An exam for AI models: fix, translate and explain COBOL programs, graded by running every answer against GnuCOBOL on hidden inputs.
- [cutlass](https://github.com/cobolverse/cutlass) - Unit tests written in COBOL that run on GnuCOBOL, gcobol, cobol2rust and ferrobol, with paragraph mocks and JUnit XML output for CI.
- [cobcov](https://github.com/cobolverse/cobcov) - Code coverage for COBOL programs, down to branches.
- [cobreduce](https://github.com/cobolverse/cobreduce) - A C-Reduce-style test case reducer for COBOL: shrinks a failing program to a minimal repro.
- [cobol-in-the-wild](https://github.com/cobolverse/cobol-in-the-wild) - Real-world COBOL programs run through several compilers and compared.
- [cobol-conformance](https://github.com/cobolverse/cobol-conformance) - Measures how much of the COBOL standard each open compiler implements, one small program per feature, with a public scoreboard.
- [bug-museum](https://github.com/cobolverse/bug-museum) - A museum of COBOL compiler bugs: each with its smallest program, the story of how it was found, and what each open compiler makes of it today.
- [punchcard](https://github.com/cobolverse/punchcard) - Run COBOL as GitHub Actions steps.

## Data and Interoperability

*Read copybooks and EBCDIC files from modern languages, or call COBOL from them.*

### Copybooks and EBCDIC

- [Cobrix](https://github.com/AbsaOSS/cobrix) - COBOL copybook parser and EBCDIC data source for Apache Spark.
- [JRecord](https://github.com/bmTas/JRecord) - Read and write COBOL data files from Java and other JVM languages via copybooks.
- [LegStar Core2](https://github.com/legsem/legstar-core2) - Mainframe COBOL and Java data integration.
- [copybook (Python)](https://github.com/zalmane/copybook) - Python parser for COBOL copybooks.
- [Stingray Reader](https://github.com/slott56/Stingray-Reader) - Read COBOL files and complex spreadsheets in Python with an explicit schema.
- [Mainframe Data Utilities](https://github.com/aws-samples/mainframe-data-utilities) - AWS Python scripts to convert and unpack EBCDIC mainframe data.
- [ebcdic-parser](https://github.com/larandvit/ebcdic-parser) - Convert mainframe EBCDIC data into delimited Unicode text.
- [cobol-copybook.jsonifier](https://github.com/jrperin/cobol-copybook.jsonifier) - Parse EBCDIC mainframe files into JSON using a copybook.
- [RCOBOLDI](https://github.com/thospfuller/rcoboldi) - Import COBOL copybook data files into R data frames.
- [Ballerina copybook module](https://github.com/ballerina-platform/module-ballerinax-copybook) - Convert copybook data to JSON and back in Ballerina.
- [go-ebcdic](https://github.com/indece-official/go-ebcdic) - Go package and CLI for transcoding EBCDIC and UTF-8.
- [cobdata](https://github.com/cobolverse/cobdata) - Converts COBOL files to JSON, CSV, Parquet, Avro or Kafka messages with a copybook, and back to the same bytes.

### Language Bridges

- [node-cobol](https://github.com/IonicaBizau/node-cobol) - Run COBOL code from Node.js.
- [node.cobol](https://github.com/IonicaBizau/node.cobol) - Run Node.js code from COBOL.
- [CobolToJson](https://github.com/bmTas/CobolToJson) - Convert COBOL data files to and from JSON, from the author of JRecord.

## Databases and Embedded SQL

*Talk to relational databases from COBOL with EXEC SQL.*

- [Open COBOL ESQL](https://github.com/opensourcecobol/Open-COBOL-ESQL) - Embedded SQL precompiler and runtime for COBOL with PostgreSQL.
- [GixSQL](https://github.com/mridoni/gixsql) - ESQL preprocessor and runtimes for GnuCOBOL with PostgreSQL, ODBC, MySQL, Oracle and SQLite.
- [Open COBOL ESQL 4J](https://github.com/opensourcecobol/Open-COBOL-ESQL-4j) - Embedded SQL for opensource COBOL 4J and PostgreSQL (archived).
- [cobsql](https://github.com/cobolverse/cobsql) - EXEC SQL preprocessor and runtime for GnuCOBOL, written in COBOL, with SQLite and PostgreSQL drivers and DB2 SQLCODEs.
- [kafkafh](https://github.com/cobolverse/kafkafh) - Kafka topics read and written as COBOL sequential files.

## Web, Cloud and Serverless

*Yes, COBOL can serve web pages, run on Kubernetes and power serverless functions.*

- [COBOL on Wheelchair](https://github.com/azac/cobol-on-wheelchair) - Micro web framework for COBOL, the famous one.
- [webbol](https://github.com/jmsdnns/webbol) - Minimal static web server written in COBOL.
- [cobol-worker](https://github.com/cloudflare/cobol-worker) - Template for running COBOL on Cloudflare Workers via WebAssembly.
- [cobol-js-emscripten](https://github.com/moxon6/cobol-js-emscripten) - Run GnuCOBOL programs in the browser with Emscripten.
- [cobolambda](https://github.com/toricls/cobolambda) - Serverless COBOL on AWS Lambda.
- [lambda-cobol](https://github.com/didier-durand/lambda-cobol) - AWS Lambda custom runtime for COBOL as a legacy modernization pattern.
- [cobol.run](https://github.com/morecobol/cobol.run) - Run serverless COBOL programs on Apache OpenWhisk.
- [kubernetes-cobol](https://github.com/IBM/kubernetes-cobol) - IBM code pattern for running a COBOL program on Kubernetes (archived).
- [COBOL-on-k8s](https://github.com/jjasghar/COBOL-on-k8s) - ETL pipeline with COBOL on Kubernetes (archived).
- [Serverless COBOL for AWS](https://github.com/BluAge/ServerlessCOBOLforAWS) - Blu Age documentation, samples and VS Code plug-in for serverless COBOL.
- [COBOL Guest Book Webapp](https://github.com/shamrice/COBOL-Guest-Book-Webapp) - Simple CGI guest book written in GnuCOBOL.

## Mainframe Platform

*The world where most COBOL lives: z/OS tooling, CICS, emulators and terminals.*

### Zowe and z/OS DevOps

- [Zowe](https://www.zowe.org/) - Open Mainframe Project framework that brings modern CLIs, APIs and IDE integration to z/OS.
- [Zowe Explorer for VS Code](https://github.com/zowe/zowe-explorer-vscode) - Browse data sets, USS files and jobs on z/OS from VS Code.
- [Zowe CLI](https://github.com/zowe/zowe-cli) - Command-line interface to z/OS for scripting and CI/CD.
- [Zowe Explorer for IntelliJ](https://github.com/zowe/zowe-explorer-intellij) - Work with z/OS data sets and jobs from IntelliJ IDEA.
- [Zowe MCP Server](https://github.com/zowe/zowe-mcp) - Model Context Protocol server that lets AI assistants work with z/OS through Zowe.
- [IBM Dependency Based Build samples](https://github.com/IBM/dbb) - Example scripts for IBM DBB, the build engine behind z/OS Git pipelines.
- [IBM-Z-zOS](https://github.com/IBM/IBM-Z-zOS) - IBM's community collection of z/OS samples, tools and files.

### CICS and Transaction Processing

- [KICKS](https://github.com/moshix/kicks) - CICS-compatible transaction processor for MVS 3.8 and z/OS.
- [BRICKS_TS](https://github.com/moshix/BRICKS_TS) - CICS-compatible transaction server.
- [CICS Java Liberty REST app](https://github.com/cicsdev/cics-java-liberty-restapp) - Sample JAX-RS app on Liberty that calls a CICS COBOL program.
- [z/OS Connect API requester sample](https://github.com/zosconnect/zosconnect-sample-cobol-apirequester) - CICS and IMS COBOL programs that call REST APIs through z/OS Connect.

### Emulators and Hobbyist Mainframes

- [Hercules (SDL Hyperion)](https://github.com/SDL-Hercules-390/hyperion) - Open source emulator for System/370, ESA/390 and z/Architecture.
- [MVS sysgen](https://github.com/MVS-sysgen/sysgen) - Automated MVS 3.8j system generation, a free way to run a classic mainframe OS.
- [tk4-hercules](https://github.com/skunklabz/tk4-hercules) - Dockerized TK4- MVS 3.8j on Hercules.
- [docker-ubuntu-hercules-mvs](https://github.com/RattyDAVE/docker-ubuntu-hercules-mvs) - Hercules and MVS in an Ubuntu container.
- [z390](https://github.com/z390development/z390) - Portable mainframe assembler and emulator that runs on Java.
- [lspf](https://github.com/daniel64/lspf) - Open source Linux version of the ISPF dialog manager.
- [cobjcl](https://github.com/cobolverse/cobjcl) - Runs HP 3000 (MPE/iX) job streams on Linux, as a GitHub Action or in the browser; the runner is written in COBOL.
- [moshix/mvs](https://github.com/moshix/mvs) - A big grab bag of useful mainframe tools and notes.

### Terminals and Fonts

- [3270font](https://github.com/rbanffy/3270font) - The classic IBM 3270 terminal font, in a modern format. It looks great in any editor.
- [oec](https://github.com/lowobservable/oec) - Connect a real IBM 3270 terminal to modern hosts.

### Security

- [CICSpwn](https://github.com/ayoul3/cicspwn) - Tool for pentesting CICS transaction servers.
- [Mainframed](https://github.com/mainframed/Mainframed) - Mainframe security auditing scripts.

## Modernization and AI

*Migrating, translating and understanding COBOL estates, increasingly with LLMs.*

- [Legacy Modernization Agents](https://github.com/Azure-Samples/Legacy-Modernization-Agents) - Microsoft sample using AI agents to migrate COBOL to Java Quarkus.
- [Modernize legacy code with GitHub Copilot](https://github.com/skills/modernize-your-legacy-code-with-github-copilot) - GitHub Skills exercise that converts a COBOL accounting system to Node.js.
- [COBOLEval](https://github.com/zorse-project/COBOLEval) - Benchmark for evaluating LLM-generated COBOL.
- [cobol-mcp](https://github.com/cobolverse/cobol-mcp) - An MCP server that lets Claude, or any MCP client, compile, run, test, trace and reduce COBOL with real compilers.
- [rustproof](https://github.com/cobolverse/rustproof) - Has Claude rewrite a COBOL program as readable Rust, then fuzzes both and sends every difference back until none are found.
- [Zorse](https://github.com/zorse-project/zorse) - Open project training LLMs on mainframe languages.
- [XMainframe](https://github.com/FSoft-AI4Code/XMainframe) - Language model specialized for mainframe modernization.
- [COBOL Legacy Benchmark Suite](https://github.com/sentientsergio/COBOL-Legacy-Benchmark-Suite) - Realistic COBOL portfolio system built for testing LLM translation tools.
- [AWS Mainframe Modernization](https://aws.amazon.com/mainframe-modernization/) - AWS managed service for refactoring or replatforming mainframe COBOL workloads.
- [Unlock mainframe data files on AWS](https://github.com/aws-samples/unlock-mainframe-data-files-on-aws) - Sample pipeline that migrates mainframe data files to AWS.

## Sample Applications

*Realistic COBOL applications to read, run and learn from.*

- [AWS CardDemo](https://github.com/aws-samples/aws-mainframe-modernization-carddemo) - Full credit card management app in COBOL, CICS, VSAM and JCL.
- [CICS GenApp](https://github.com/cicsdev/cics-genapp) - IBM's General Insurance Application, a classic CICS COBOL sample.
- [CICS Banking Sample Application](https://github.com/cicsdev/cics-banking-sample-application-cbsa) - IBM's CICS banking sample in COBOL with modern front ends (archived).
- [Bank of Z](https://github.com/IBM/Bank-of-Z) - IBM sample application showing how to work with mainframe software.
- [BankDemo](https://github.com/RocketSoftwareCOBOLandMainframe/BankDemo) - Rocket Enterprise Developer tutorials and demo banking application.
- [zECS](https://github.com/walmartlabs/zECS) - Walmart's z/OS-based enterprise cache service, written in COBOL for CICS.
- [DSF](https://github.com/navikt/DSF) - Norway's real national insurance system source, published by NAV (archived).
- [taxe-fonciere](https://github.com/etalab/taxe-fonciere) - France's property tax calculation source code, published by Etalab.
- [BAMS](https://github.com/mikebharris/BAMS) - Attendee management system written as a deliberately legacy-style GnuCOBOL app.
- [IBM Z Open Editor samples](https://github.com/IBM/zopeneditor-sample) - Sample COBOL, PL/I and JCL for trying IBM Z Open Editor.

## Fun and Unusual Projects

*Proof that COBOL can do anything if you are stubborn enough.*

- [CobolCraft](https://github.com/meyfa/CobolCraft) - A Minecraft server written in COBOL.
- [FPS.cob](https://github.com/icitry/FPS.cob) - A first-person shooter written in COBOL.
- [Cisp](https://github.com/lauryndbrown/Cisp) - A Common Lisp interpreter built in COBOL.
- [perceptronCobol](https://github.com/victorqribeiro/perceptronCobol) - A perceptron neural network in COBOL.
- [1brc-cobol](https://github.com/nibrobb/1brc-cobol) - A COBOL entry for the One Billion Row Challenge.
- [WOPO](https://github.com/qgevans/WOPO) - An IRC bot written in COBOL-74.
- [Discord bot in COBOL](https://github.com/whatweretheythinking/the-most-unexpected-project-ever) - A Discord bot written (almost) entirely in COBOL.
- [snek](https://github.com/lewisjb/snek) - Snake in COBOL using ncurses.
- [TicTacTOBOL](https://github.com/ShaunLawrie/TicTacTOBOL) - Tic-tac-toe in COBOL, written for learning.
- [LDPL](https://github.com/Lartu/ldpl) - A COBOL-inspired language that compiles to C++.
- [GIBSON](https://github.com/kmilne40/GIBSON) - Simulated z/OS mainframe for learning and security practice.
- [COBOLC](https://github.com/cobolverse/cobolc) - A C compiler written in COBOL that compiles LLVM IR to COBOL, with DOOM running in the browser by way of COBOL and WebAssembly.
- [couple-relay](https://github.com/cobolverse/couple-relay) - An MCP server written in COBOL and built with gcobol that lets two AI assistants leave notes for each other.
- [cobweb](https://github.com/cobolverse/cobweb) - A COBOL playground styled as a 1960s machine room.
- [late-operator](https://github.com/cobolverse/late-operator) - A mystery game written in COBOL: a night shift in 1986 with a 3270 terminal, a telephone and a rack of tapes, played in the browser.
- [cobtune](https://github.com/cobolverse/cobtune) - A sound player written in COBOL and run in the browser; edit the COBOL and the song changes.
- [living-galaxy](https://github.com/cobolverse/living-galaxy) - A galaxy to fly through in the browser: COBOL makes the stars, runs their history and draws every pixel on the GPU.

## Courses and Tutorials

*Free and paid ways to learn COBOL, from your first DISPLAY to CICS.*

- [COBOL Programming Course](https://github.com/openmainframeproject/cobol-programming-course) - Open Mainframe Project's free getting-started course with labs, the most starred COBOL repo on GitHub.
- [COBOL Programming with VSCode (Coursera)](https://www.coursera.org/learn/cobol-programming-vscode) - IBM's Coursera course built on the Open Mainframe Project material.
- [IBM Z Xplore](https://www.ibm.com/products/z/resources/zxplore) - Free hands-on learning platform with a real z/OS system and COBOL challenges.
- [IBM Z Mainframe Skills Depot](https://www.ibm.com/z/resources/mainframe-skills) - IBM's catalog of free mainframe and COBOL training.
- [COBOL fundamentals training (Rocket)](https://github.com/RocketSoftware/cobol-fundamentals-training) - Rocket Software's COBOL fundamentals training material.
- [COBOL Guide](https://github.com/mikeroyal/COBOL-Guide) - A broad guide to COBOL, tools and mainframe careers.
- [COBOL Examples](https://github.com/shamrice/COBOL-Examples) - Example programs that demonstrate COBOL syntax and features one by one.
- [COBOL katas](https://github.com/mikebharris/COBOL-katas) - Classic programming katas with GnuCOBOL solutions.
- [cobol-crash-course](https://github.com/AndresCdo/cobol-crash-course) - Lectures, examples and tools for learning COBOL.
- [Open Mainframe Project Mentorship](https://github.com/openmainframeproject-internship/resources) - Resources from the Open Mainframe Project mentorship program.

## Books

*Paper and PDF, old and new.*

- [Beginning COBOL for Programmers](https://www.oreilly.com/library/view/beginning-cobol-for/9781430262534/) - Michael Coughlan (Apress, 2014). A thorough modern introduction for people who already code.
- [Beginning COBOL for Programmers source code](https://github.com/Apress/beg-cobol-for-programmers) - The book's example programs.
- [Modern Mainframe Development](https://www.oreilly.com/library/view/modern-mainframe-development/9781098107017/) - Tom Taulli (O'Reilly, 2022). COBOL, databases and next-generation approaches.
- [Modern Mainframe Development code](https://github.com/ttaulli/Modern-mainframe-development) - Companion code for Taulli's book.
- [Murach's Mainframe COBOL](https://www.abebooks.com/9781890774240/murachs-mainframe-cobol-Murach-Mike-1890774243/plp) - Mike Murach, Anne Prince and Raul Menendez. The classic workplace guide to IBM mainframe COBOL.
- [GnuCOBOL Programmer's Guide](https://gnucobol.sourceforge.io/HTML/gnucobpg.html) - Gary Cutler's free, complete guide to GnuCOBOL.
- [GnuCOBOL cheat sheet](https://ocamlpro.github.io/cobol-cheat-sheets/gnucobol-cs.pdf) - OCamlPro's printable quick reference for GnuCOBOL compiler options and syntax.
- [GnuCOBOL guides](https://gnucobol.sourceforge.io/guides.html) - All official GnuCOBOL manuals and quick references.

## Reference and Standards

*The language as defined, and as implemented.*

- [gcobol vs GnuCOBOL](https://iladin.github.io/Awesome-COBOL/gcobol-vs-gnucobol.html) - This list's detailed, sourced comparison of the two free COBOL compilers.
- [ISO/IEC 1989:2023](https://www.iso.org/standard/74527.html) - The current international COBOL standard.
- [Enterprise COBOL for z/OS documentation](https://www.ibm.com/support/pages/enterprise-cobol-zos-documentation-library) - IBM's language reference, programming guide and migration guide for every release.
- [Rocket Visual COBOL documentation](https://www.microfocus.com/documentation/visual-cobol/) - Language reference and product docs for Visual COBOL.
- [COBOL on Wikipedia](https://en.wikipedia.org/wiki/COBOL) - History, design, standards and criticism, in one place.
- [List of COBOL software and tools](https://en.wikipedia.org/wiki/List_of_COBOL_software_and_tools) - Wikipedia's list of COBOL compilers and tools.
- [Rosetta Code: COBOL](https://rosettacode.org/wiki/Category:COBOL) - Hundreds of programming tasks solved in COBOL, side by side with other languages.

## Communities

*Where COBOL people talk.*

- [Open Mainframe Project](https://openmainframeproject.org/) - Linux Foundation home of Zowe, COBOL Check, the COBOL course and more.
- [OMP COBOL Working Group](https://github.com/openmainframeproject/wg-cobol) - Open Mainframe Project working group for COBOL.
- [Zowe community](https://github.com/zowe/community) - Zowe squads, meetings and contribution guides.
- [GnuCOBOL discussion](https://sourceforge.net/p/gnucobol/discussion/) - Forums for GnuCOBOL help and development.
- [r/cobol](https://www.reddit.com/r/cobol/) - Reddit community for COBOL programmers.
- [r/mainframe](https://www.reddit.com/r/mainframe/) - Reddit community for the wider mainframe world.
- [comp.lang.cobol](https://groups.google.com/g/comp.lang.cobol) - The long-running Usenet group, readable through Google Groups.
- [IBM Z and LinuxONE Community](https://community.ibm.com/community/user/ibmz-and-linuxone/home) - IBM's forums and blogs for Z, including COBOL.
- [Planet Mainframe](https://planetmainframe.com/) - News, opinion and careers for the mainframe community.

## Related Lists

*More curated goodness.*

- [Awesome Mainframes](https://github.com/FuzzyMainframes/Awesome-Mainframes) - Mainframe resources and projects.
- [Awesome Mainframe Hacking](https://github.com/samanL33T/Awesome-Mainframe-Hacking) - Mainframe security resources.
- [Awesome Emulators and Simulators](https://github.com/mcicolella/awesome-emulators-simulators) - Emulators for PCs, home computers, mainframes and more.
- [loveOSS/awesome-cobol](https://github.com/loveOSS/awesome-cobol) - An earlier COBOL list in the awesome-python style.
- [Awesome](https://github.com/sindresorhus/awesome) - The list of awesome lists.

## Contributing

Contributions are welcome! Read the [contribution guidelines](contributing.md) first. In short: add your entry to `data/resources.json`, run `python3 scripts/build.py`, and open a pull request.

This list links to projects and never copies their source code. Each project keeps its own license.
