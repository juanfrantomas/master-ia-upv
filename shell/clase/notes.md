# Shell en Entornos Linux
## Linux filesystem 
Below is a clear, concise explanation of the common top-level directories you’ll see under `/` on most Linux distributions (the Filesystem Hierarchy). Each entry contains: a short purpose, typical contents, and a short example / note.

---

* `/` — **root of the filesystem**
  Purpose: The top-level directory; everything lives under this.
  Typical contents: all directories listed below.
  Note: Not to be confused with the `root` *user* (see `/root`).

* `/bin` — **essential user binaries**
  Purpose: Essential command-line programs for all users needed at boot and single-user mode.
  Typical contents: `ls`, `cp`, `mv`, `bash`, `cat`.
  Example: `/bin/ls`.

* `/sbin` — **system binaries (admin tools)**
  Purpose: System administration binaries for the superuser.
  Typical contents: `fdisk`, `ifconfig` (on some systems), `shutdown`.
  Note: Usually executed by root or via `sudo`.

* `/usr` — **userland programs and data**
  Purpose: Secondary hierarchy with most user utilities, libraries, documentation. Read-only at runtime on some systems.
  Typical contents: `/usr/bin` (non-essential user binaries), `/usr/lib`, `/usr/share`, `/usr/local`.
  Note: Big, contains most installed software.

* `/usr/bin` — **non-essential user binaries**
  Purpose: Normal programs for users (not required for booting).
  Typical contents: `python3`, `gcc`, many installed tools.

* `/usr/sbin` — **non-essential system binaries**
  Purpose: System administrator binaries that are not required for booting.
  Typical contents: daemons and admin tools installed by packages.

* `/usr/local` — **locally installed software**
  Purpose: Software you compile/install locally (not managed by package manager). Keeps local installs separate from distro packages.
  Typical contents: `bin`, `lib`, `share` under `/usr/local`.

* `/lib`, `/lib64` — **essential shared libraries**
  Purpose: Shared libraries required by binaries in `/bin` and `/sbin`.
  Typical contents: `libc.so`, kernel modules location is `/lib/modules`.
  Note: On 64-bit systems you’ll often see `/lib64` too.

* `/boot` — **boot loader & kernel files**
  Purpose: Files needed to boot the system (kernels, initramfs, bootloader config).
  Typical contents: `vmlinuz-...`, `initramfs.img`, `grub/`.

* `/dev` — **device files**
  Purpose: Device nodes that represent hardware and virtual devices (block, char devices).
  Typical contents: `sda`, `tty`, `null`, `loop0`.
  Note: Managed dynamically (udev).

* `/proc` — **process and kernel runtime info (virtual)**
  Purpose: Virtual filesystem exposing kernel and process info; entries are generated on-the-fly.
  Typical contents: `/proc/cpuinfo`, `/proc/[pid]/`, `/proc/meminfo`.
  Important: Not regular files — reading them queries kernel state.

* `/sys` — **kernel and device tree (virtual)**
  Purpose: Another virtual filesystem exposing kernel objects and device attributes (sysfs).
  Typical contents: device directories under `/sys/class`, `/sys/block`, etc.

* `/run` — **runtime variable files**
  Purpose: Temporary runtime data (PID files, sockets) that are valid while the system is running.
  Typical contents: `/run/lock`, `/run/sshd.pid`, systemd/runtime files.
  Note: Replaces some of `/var/run` on modern systems (often a tmpfs).

* `/var` — **variable runtime data**
  Purpose: Files that change at runtime: logs, mail, spool, caches.
  Typical contents: `/var/log`, `/var/spool`, `/var/lib`, `/var/cache`.
  Note: Often grows and needs monitoring.

* `/etc` — **system configuration files**
  Purpose: Host-specific system-wide configuration files.
  Typical contents: `passwd`, `fstab`, `hosts`, service `.conf` files in `/etc/`.
  Warning: Editing here affects system behavior—use care.

* `/home` — **user home directories**
  Purpose: Personal files and user configs for normal users.
  Typical contents: `/home/alice`, `/home/bob`.
  Note: On single-user or root-only systems, home might be different; system users may have other locations.

* `/root` — **root user’s home directory**
  Purpose: Home directory for the `root` (superuser) account.
  Typical contents: dotfiles for root, administrative scripts.
  Note: Not to be confused with `/` (root of filesystem).

* `/media` — **mount points for removable media**
  Purpose: Where removable media (CDs, USBs) are automatically mounted by desktop environments.
  Typical contents: `/media/usb0`, `/media/cdrom`.

* `/mnt` — **temporary mount points**
  Purpose: Traditional place to temporarily mount filesystems (admin-created mounts).
  Typical contents: empty by default; admin may use `/mnt/backup` etc.

* `/opt` — **optional/add-on software**
  Purpose: Third-party applications packaged as a single directory tree. Useful for commercial or large packages.
  Typical contents: `/opt/google`, `/opt/<app>`.

* `/srv` — **service data**
  Purpose: Data served by the system (e.g., web server data, FTP data).
  Typical contents: `/srv/www`, `/srv/ftp`. Usage varies by distro.

* `/tmp` — **temporary files**
  Purpose: Temporary files that may be deleted at reboot (often a tmpfs).
  Typical contents: temporary application files.
  Warning: Do not store important data here permanently.

* `/lost+found` — **recovered files after fsck**
  Purpose: Hidden place where the filesystem checker (`fsck`) places orphaned files recovered after disk errors.
  Typical contents: files with numeric names after a failed check. Present only on some filesystems (e.g., ext4).

---

### Extra notes & best practices

* The exact layout can vary slightly between distributions, but the list above follows the traditional FHS conventions and common modern usages.
* Most system dirs require root permissions to modify—use `sudo` carefully.
* Use `/usr/local` or `/opt` for custom installs to avoid conflicts with package manager files.
* Monitor `/var` (logs, caches) and `/tmp` to avoid running out of disk space.
* Avoid removing files in `/boot`, `/lib`, `/etc`, `/usr` unless you know exactly what you’re doing — this can make the system unbootable.

## Permissions

Examples (simple and simplified):

- `$ chown alberto /trabajos`    — owner = alberto
- `$ chgrp alumnos /trabajos`   — owning group = alumnos
- `$ chmod u+rwx /trabajos`     — add rwx to owner
- `$ chmod g=rx /trabajos`      — set r-x for group
- `$ chmod o-rwx /trabajos`     — remove rwx from others
- `$ chmod 750 /trabajos`       — rwxr-x--- (octal)

## 5. Process management

The commands `jobs`, `fg` and `bg` are used to manage processes started from the current shell:

- `jobs`  — list jobs started in the background or suspended in the current shell (shows job ids and statuses).
- `fg %[job]`  — bring a job to the foreground (e.g. `fg %1` brings job 1 to foreground).
- `Ctrl+Z`  — suspend the currently running foreground process (sends SIGTSTP and leaves it stopped).
- `bg %[job]`  — resume a suspended job in the background (e.g. `bg %1`).

Simple workflow example:

1. Start a long command: `sleep 300 &` (runs in background) or `sleep 300` then press `Ctrl+Z` to suspend it.
2. Use `jobs` to see the job number.
3. Use `fg %1` to bring job 1 to foreground, or `bg %1` to keep it running in background.

```bash
> sleep 1000
^Z
[1]  + 28707 suspended  sleep 1000
> bg
[1]  + 28707 continued  sleep 1000
> sleep 500 &
[2] 28828
> jobs
[1]  - running    sleep 1000
[2]  + running    sleep 500
> 
> fg %1
[1]  - 28707 running    sleep 1000
bg
^Z
[1]  + 28707 suspended  sleep 1000
> bg
[1]  - 28707 continued  sleep 1000
> fg
[2]  - 28828 running    sleep 500
^Z
[2]  + 28828 suspended  sleep 500
> bg
[2]  - 28828 continued  sleep 500
> jobs
[1]  + running    sleep 1000
[2]  - running    sleep 500

```

## Signals

Signals are used to communicate with processes, typically to control their behavior. Here are some key signals and related commands:

## Key signals

* **SIGTERM (15)** — polite termination request. The process can catch it and perform cleanup.
  Usage: `kill PID`  (by default sends SIGTERM)
  Example: `kill $pid`

* **SIGSTOP** — immediately stops the process. **Cannot** be caught or ignored.
  Usage: `kill -STOP PID`
  Example: `kill -STOP $pid`

* **SIGCONT** — resumes a stopped process.
  Usage: `kill -CONT PID`
  Example: `kill -CONT $pid`

* **SIGKILL (9)** — forcefully terminates the process; no cleanup is possible.
  Usage: `kill -9 PID` or `kill -KILL PID`
  Example: `kill -9 $pid`

### Practical commands

* `kill PID` — sends SIGTERM to PID.
* `kill -STOP PID` — stops (suspends) the process.
* `kill -CONT PID` — continues (resumes) the process.
* `kill -9 PID` — force-kills the process.
* `kill -l` — list signals and their numbers.
* `pkill -f pattern` — send a signal to processes whose command matches `pattern`.
  Example: `pkill -TERM -f myserver`
* `killall name` — send SIGTERM to all processes with that name.
  Example: `killall nginx`

### Job control (interactive shell)

* `Ctrl+Z` — sends **SIGTSTP** (suspend) to the foreground process.
* `jobs` — list shell jobs (`+` current job, `-` previous job).
* `bg` — resume the `+` job in the background (equiv. to `bg %+`).
* `fg` — bring the `+` job to the foreground (equiv. to `fg %+`).
* Quick notation: `%1`, `%2` to refer by job number.

Example:

```bash
sleep 1000 &         # start in background
sleep 2000           # in foreground; press Ctrl+Z to suspend
jobs
bg                   # resume in background (sends SIGCONT)
fg %1                # bring job 1 to foreground
```

### State check

* `ps -o pid,stat,cmd -p PID` — show process state; `STAT` can be:

  * `T` = stopped (traced or suspended),
  * `S`/`R` = sleeping/running.
    Example: `ps -o pid,stat,cmd -p $pid`

### Permissions

* Only the **process owner** or **root** can send signals to a process.

### Best practices (quick)

* Try `kill PID` (SIGTERM) first to allow cleanup.
* If it doesn't respond, use `kill -9 PID`.
* Use `SIGSTOP`/`SIGCONT` for pausing/resuming (debugging), not for killing.

## Globbing (wildcards) and quoting

Globbing lets the shell expand wildcard patterns into matching filenames before running a command.

Common wildcards:
- `*`  — matches any string (including empty)
- `?`  — matches any single character
- `[...]` — matches any one character in the bracket or range (e.g. `[1-4]`)
- `{a,b}` — expands to each comma-separated option (brace expansion)

Examples (expansion occurs before the command runs):
- `cd /proc`
- `ls -d *info`
- `ls -d 1*`
- `ls -d 1?`
- `ls -d [14]*`
- `ls -d [1-4]*`
- `ls -d {bu*,sy*}`
- `cd ~`

Quoting and escaping:
- Single quotes `'...'` prevent all expansions inside them (literal text).
- Double quotes `"..."` prevent globbing/word-splitting but still allow parameter and command expansion (`$var`, `$(...)`).
- Backslash `\` escapes the next character (prevents its special meaning).
- Backticks `` `...` `` run command substitution (legacy) — prefer `$(...)`.

Keep it simple: use quotes to stop unwanted expansion, and use wildcards to target many files at once.

## I/O redirection (stdin / stdout / stderr)

Quick summary:

- File descriptors: `0` = stdin, `1` = stdout, `2` = stderr.

Stdin redirection:
- Use `<` to feed a file as standard input.
- Syntax: `command < file`
- Example: `sort < names.txt`  (sort reads lines from names.txt)

Stdout redirection:
- Use `>` to overwrite or `>>` to append stdout to a file.
- Syntax: `command > file`  (overwrite)
          `command >> file` (append)
- Examples: `ls > listing.txt`  /  `ls .. >> listing.txt`

Stderr redirection:
- Use `2>` (overwrite) or `2>>` (append) to redirect stderr.
- Example: `ls /bad 2> /dev/null`  (send errors to the null device)

Redirecting both stdout and stderr:
- `command > out 2>&1`  (send stdout to out, then redirect stderr to the same place)
- Bash shorthand: `command &> out`  (redirect both to out)

Notes:
- Redirection is handled by the shell before the command runs.
- Use the appropriate redirection to capture output or hide errors.

## grep — searching text in files

Search for text patterns in one or more files and print matching lines.

Syntax:
```
grep [-inHv] pattern [file(s)]
```
Options (common):
- `-i`  ignore case
- `-n`  print line numbers
- `-H`  print filename
- `-v`  invert match (lines that do NOT contain the pattern)

Examples:
- `grep -Hn name *.txt`       — search "name" in all `*.txt` files
- `grep -iHn '^[ac]' *.txt`   — lines that start with `a` or `c` (case-insensitive)
- `grep -Hn ',$' *.txt`       — lines that end with a comma
- `grep -Hnv '\.' *.txt`     — lines that do NOT contain a dot

Note: `.` is a regex wildcard in grep and may also be interpreted by the shell; use single quotes and escape `.` (`'\.'`) to match a literal dot.

