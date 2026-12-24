export const photos = {
  videoReview: { src: '/photos/video-review.jpg', alt: 'Frederique goes over a swing on a tablet with a student' },
  filmingSwing: { src: '/photos/filming-swing.jpg', alt: "Frederique films a student's swing on a tablet from down the line" },
  armDrill: { src: '/photos/arm-drill.jpg', alt: 'Frederique demonstrates an arm position while a student copies it' },
  armConnection: { src: '/photos/arm-connection.jpg', alt: "Frederique checks a student's arm position during a drill" },
  setupHelp: { src: '/photos/setup-help.jpg', alt: 'Frederique helps a student set up over the ball' },
  gripHelp: { src: '/photos/grip-help.jpg', alt: "Frederique adjusts a young student's hands and wrists" },
  extensionDrill: { src: '/photos/extension-drill.jpg', alt: 'Frederique guides a young student through arm extension with a club' },
  swing1: { src: '/photos/swing-1.jpg', alt: 'Frederique demonstrates a swing with her lead arm parallel to the ground' },
  swing2: { src: '/photos/swing-2.jpg', alt: 'Frederique demonstrates a swing with the shaft parallel to the ground' },
  swing3: { src: '/photos/swing-3.jpg', alt: 'Frederique demonstrates the follow-through with both arms extended' },
  simulator: { src: '/photos/simulator.jpg', alt: 'Frederique helps a golfer hold the finish of a swing in an indoor simulator' },
  juniorGroup: { src: '/photos/junior-group.jpg', alt: 'Frederique with four junior golfers on the course' },
  juniorExtension: { src: '/photos/junior-extension.jpg', alt: 'Frederique guides a junior golfer through arm extension with a club' },
  // The same photos with their own grass, trees and sky continued to the left, so they can fill a wide screen
  videoReviewWide: { src: '/photos/video-review-wide.jpg', alt: 'Frederique goes over a swing on a tablet with a student' },
  armConnectionWide: { src: '/photos/arm-connection-wide.jpg', alt: "Frederique checks a student's arm position during a drill" },
  filmingSwingWide: { src: '/photos/filming-swing-wide.jpg', alt: "Frederique films a student's swing on a tablet from down the line" },
} as const;

export type PhotoName = keyof typeof photos;
