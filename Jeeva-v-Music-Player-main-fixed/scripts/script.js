new Vue({
  el: "#app",
  data() {
    return {
      audio: null,
      circleLeft: null,
      barWidth: null,
      duration: null,
      currentTime: null,
      isTimerPlaying: false,
      tracks: [
        {
          name: "Sai Abiyankar",
          artist: "Pradeep Ranganathan",
          cover:
            "https://i0.wp.com/cinemaspice.in/wp-content/uploads/2025/08/Oorum-Blood-song-Dude-review.jpg?fit=640%2C800&ssl=1",
          source: "mp3/Oorum_Blood_-_Sai_Abhyankkar.mp3",
          url: "https://youtu.be/4Bsc2uI_LsM?list=RD4Bsc2uI_LsM",
          favorited: false,
        },
        {
          name: "Anirudh",
          artist: "Sivakarthikeyan",
          cover:
            "https://static.moviecrow.com/marquee/thangapoovey-video-song-from-madharaasi-released/250926_thumb_665.jpg",
          source: "mp3/Thangapoovey_-_Anirudh_Ravichander.mp3",
          url: "https://youtu.be/Rev9xjajSlM?list=RDRev9xjajSlM",
          favorited: true,
        },
        {
          name: "Imman",
          artist: "Vijay",
          cover:
            "https://i.pinimg.com/1200x/f6/9c/b8/f69cb8842bde97a5958650cd871e6e4e.jpg",
          source: "mp3/Kandangi_Kandangi_-_Vijay_Shreya_Ghoshal.mp3",
          url: "https://youtu.be/A64oFRutkeI?list=RDA64oFRutkeI",
          favorited: false,
        },
        {
          name: "Harish jayraj",
          artist: "Surya",
          cover:
            "https://i1.sndcdn.com/artworks-000079287279-apyd9j-t500x500.jpg",
          source: "mp3/Vizhi_Moodi_Yosithaal_-_Karthik_Prashanthini.mp3",
          url: "https://youtu.be/YDaOQz6-nrA?list=RDYDaOQz6-nrA",
          favorited: false,
        },
        {
          name: "Santhosh Narayanan",
          artist: "Vijay Sethupathi",
          cover:
            "https://media.cinemaexpress.com/cinemaexpress%2F2025-05-03%2Fv6fmvakp%2FThalaivan-Thalaivii.jpg?w=480&auto=format%2Ccompress",
          source: "mp3/Pottala_Muttaye_-_Thalaivan_Thalaivii.mp3",
          url: "https://youtu.be/sWT7S6T0Qzw?list=RDsWT7S6T0Qzw",
          favorited: true,
        },
        {
          name: "Yuvan Shankar Raja",
          artist: "Karthi",
          cover:
            "https://www.tamil2lyrics.com/wp-content/uploads/2017/02/paiyaa2.jpg",
          source: "mp3/Thuli_Thuli_Mazhaiyaai_-_Haricharan.mp3",
          url: "https://youtu.be/v-hL3sks2qI?list=RDv-hL3sks2qI",
          favorited: false,
        },
        {
          name: "Hip Hop Tamizha",
          artist: "Atharva",
          cover:
            "https://source.boomplaymusic.com/group10/M00/05/25/2fc2554f51974d88ac9028e784357203_464_464.jpg",
          source:
            "mp3/Vilambara_Idaiveli_-_Christopher_Stanley_Sudharshan_Ashok_Srinisha_Jayaseelan_Hiphop_Tamizha.mp3",
          url: "https://youtu.be/dsrku40uZMc?list=RDdsrku40uZMc",
          favorited: true,
        },
      ],
      currentTrack: null,
      currentTrackIndex: 0,
      transitionName: null,
    };
  },
  methods: {
    play() {
      if (this.audio.paused) {
        this.audio.play();
        this.isTimerPlaying = true;
      } else {
        this.audio.pause();
        this.isTimerPlaying = false;
      }
    },
    generateTime() {
      let width = (100 / this.audio.duration) * this.audio.currentTime;
      this.barWidth = width + "%";
      this.circleLeft = width + "%";
      let durmin = Math.floor(this.audio.duration / 60);
      let dursec = Math.floor(this.audio.duration - durmin * 60);
      let curmin = Math.floor(this.audio.currentTime / 60);
      let cursec = Math.floor(this.audio.currentTime - curmin * 60);
      if (durmin < 10) {
        durmin = "0" + durmin;
      }
      if (dursec < 10) {
        dursec = "0" + dursec;
      }
      if (curmin < 10) {
        curmin = "0" + curmin;
      }
      if (cursec < 10) {
        cursec = "0" + cursec;
      }
      this.duration = durmin + ":" + dursec;
      this.currentTime = curmin + ":" + cursec;
    },
    updateBar(x) {
      let progress = this.$refs.progress;
      let maxduration = this.audio.duration;
      let position = x - progress.offsetLeft;
      let percentage = (100 * position) / progress.offsetWidth;
      if (percentage > 100) {
        percentage = 100;
      }
      if (percentage < 0) {
        percentage = 0;
      }
      this.barWidth = percentage + "%";
      this.circleLeft = percentage + "%";
      this.audio.currentTime = (maxduration * percentage) / 100;
      this.audio.play();
    },
    clickProgress(e) {
      this.isTimerPlaying = true;
      this.audio.pause();
      this.updateBar(e.pageX);
    },
    prevTrack() {
      this.transitionName = "scale-in";
      this.isShowCover = false;
      if (this.currentTrackIndex > 0) {
        this.currentTrackIndex--;
      } else {
        this.currentTrackIndex = this.tracks.length - 1;
      }
      this.currentTrack = this.tracks[this.currentTrackIndex];
      this.resetPlayer();
    },
    nextTrack() {
      this.transitionName = "scale-out";
      this.isShowCover = false;
      if (this.currentTrackIndex < this.tracks.length - 1) {
        this.currentTrackIndex++;
      } else {
        this.currentTrackIndex = 0;
      }
      this.currentTrack = this.tracks[this.currentTrackIndex];
      this.resetPlayer();
    },
    resetPlayer() {
      this.barWidth = 0;
      this.circleLeft = 0;
      this.audio.currentTime = 0;
      this.audio.src = this.currentTrack.source;
      setTimeout(() => {
        if (this.isTimerPlaying) {
          this.audio.play();
        } else {
          this.audio.pause();
        }
      }, 300);
    },
    favorite() {
      this.tracks[this.currentTrackIndex].favorited =
        !this.tracks[this.currentTrackIndex].favorited;
    },
  },
  created() {
    let vm = this;
    this.currentTrack = this.tracks[0];
    this.audio = new Audio();
    this.audio.src = this.currentTrack.source;
    this.audio.ontimeupdate = function () {
      vm.generateTime();
    };
    this.audio.onloadedmetadata = function () {
      vm.generateTime();
    };
    this.audio.onended = function () {
      vm.nextTrack();
      this.isTimerPlaying = true;
    };

    // this is optional (for preload covers)
    for (let index = 0; index < this.tracks.length; index++) {
      const element = this.tracks[index];
      let link = document.createElement("link");
      link.rel = "prefetch";
      link.href = element.cover;
      link.as = "image";
      document.head.appendChild(link);
    }
  },
});
