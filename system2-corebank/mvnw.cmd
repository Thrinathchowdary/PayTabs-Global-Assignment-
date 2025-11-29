@REM Apache Maven Wrapper
@REM Copyright 2015-2020 The Apache Software Foundation
@REM
@REM Licensed under the Apache License, Version 2.0 (the "License");
@REM you may not use this file except in compliance with the License.
@REM You may obtain a copy of the License at
@REM
@REM      https://www.apache.org/licenses/LICENSE-2.0
@REM
@REM Unless required by applicable law or agreed to in writing, software
@REM distributed under the License is distributed on an "AS IS" BASIS,
@REM WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
@REM See the License for the specific language governing permissions and
@REM limitations under the License.
@REM

@if "%DEBUG%" == "" @echo off
@setlocal

set DIRNAME=%~dp0
if "%DIRNAME%" == "" set DIRNAME=.
set APP_BASE_NAME=%~n0
set APP_HOME=%DIRNAME%

@setlocal enabledelayedexpansion

set _JAVA_OPTIONS=

for /f "tokens=1,* delims= " %%A in ("%MAVEN_OPTS%") do (
    if "%%A"=="jvmarg" (
        set "JVM_CONFIG_MAVEN_PROPS=!JVM_CONFIG_MAVEN_PROPS! %%B"
    ) else (
        set "MAVEN_OPTS=!MAVEN_OPTS! %%A"
    )
)

@setlocal enableextensions enabledelayedexpansion
for /F "usebackq delims=" %%a in ("%MAVEN_PROJECTBASEDIR%\.mvn\jvm.config") do set JVM_CONFIG_MAVEN_PROPS=!JVM_CONFIG_MAVEN_PROPS! %%a

set MAVEN_JAVA_EXE=
if not "%JAVA_HOME%" == "" (
  if exist "%JAVA_HOME%\bin\java.exe" (
    set MAVEN_JAVA_EXE=%JAVA_HOME%\bin\java.exe
  )
)

if "%MAVEN_JAVA_EXE%"=="" (
  for /F "usebackq delims=" %%a in ('where java.exe 2^>nul') do set MAVEN_JAVA_EXE=%%a
)

if "%MAVEN_JAVA_EXE%"=="" (
  echo.
  echo Error: JAVA_HOME not found in your environment, and no Java executable found in PATH.
  echo Please set the JAVA_HOME variable in your environment to match the
  echo location of your Java installation.
  echo.
  goto error
)

if exist "%MAVEN_PROJECTBASEDIR%\.mvn\mavenrc_pre.bat" (
  "%MAVEN_PROJECTBASEDIR%\.mvn\mavenrc_pre.bat"
)

if exist "%MAVEN_PROJECTBASEDIR%\.mvn\mavenrc_post.bat" (
  "%MAVEN_PROJECTBASEDIR%\.mvn\mavenrc_post.bat"
)

@setlocal

set CLASSPATH=
for /F "usebackq delims=" %%a in ('dir /b "%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\*.jar"') do (
  set "CLASSPATH=!CLASSPATH!%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\%%a;"
)

%MAVEN_JAVA_EXE% ^
  %JVM_CONFIG_MAVEN_PROPS% ^
  -classpath "%CLASSPATH%" ^
  "-Dmaven.home=%MAVEN_PROJECTBASEDIR%\.mvn" ^
  "-Dmaven.multiModuleProjectDirectory=%MAVEN_PROJECTBASEDIR%" ^
  %MAVEN_OPTS% ^
  %MAVEN_DEBUG_OPTS% ^
  "-Dbasedir=%MAVEN_PROJECTBASEDIR%" ^
  org.apache.maven.wrapper.MavenWrapperMain %*

if ERRORLEVEL 1 goto error
goto end

:error
set ERROR_CODE=1

:end
@endlocal & set ERROR_CODE=%ERROR_CODE%

if not "%MAVEN_SKIP_RC%"=="" goto skipRcPost
@REM check for post script, e.g. mavenrc_post.bat
if exist "%MAVEN_PROJECTBASEDIR%\.mvn\mavenrc_post.bat" (
  "%MAVEN_PROJECTBASEDIR%\.mvn\mavenrc_post.bat"
)
:skipRcPost

@endlocal & exit /B %ERROR_CODE%
