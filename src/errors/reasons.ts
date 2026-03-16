interface Reasons {
	auth: {
		missing: string
		invalid: string
		invalidToken: string
		verifyingError: string
		generatingAccessTokenError: string
		generatingRefreshTokenError: string
	}
	param: {
		invalid: string
	}
	route: {
		notFound: string
	}
	validation: {
		zodError: string
		error: string
	}
	experiment: {
		notFound: string
		participantNotFound: string
		duplicateExperimentName: string
		creationFailed: string
		qualtrics: {
			notAssociated: string
		}
	}
	participant: {
		notFound: string
		creationFailed: string
		duplicateParticipantNum: string
		updateFailed: string
		deleteFailed: string
		logoutFailed: string
		invalidRefreshToken: string
		errorUpdateRefreshToken: string
	}
	qualtrics: {
		notFound: string
		apiCallFailed: string
		timeout: string
	}
	admin: {
		notFound: string
		updateFailed: string
		missingOTPInitialSecret: string
		invalidOtp: string
		invalidRefreshToken: string
		invalid: string
		errorUpdateRefreshToken: string
	}
	user: {
		updateUser: string
	}
	category: {
		notFound: string
	}
	logReport: {
		notFound: string
		category: {
			notFound: string
			unknown: string
			food: {
				notFound: string
				invalid: string
			}
			symptoms: {
				notFound: string
				invalid: string
			}
			medications: {
				notFound: string
				invalid: string
			}
			sport: {
				notFound: string
				invalid: string
			}
			stool: {
				notFound: string
				invalid: string
			}
			supplements: {
				notFound: string
				invalid: string
			}
			measurements: {
				notFound: string
				invalid: string
			}
			sleep: {
				notFound: string
				invalid: string
			}
		}
	}
	savedItem: {
		notFound: string
		unknown: string
	}
	sport: {
		notFound: string
	}
	timeFrame: {
		invalid: string
	}
	unknown: string
}

export const reasons: Reasons = {
	auth: {
		missing: 'auth.missing',
		invalid: 'auth.invalid',
		invalidToken: 'auth.invalidToken',
		verifyingError: 'auth.verifyingError',
		generatingAccessTokenError: 'auth.generatingAccesTokenError',
		generatingRefreshTokenError: 'auth.generatingrefreshTokenError',
	},
	param: {
		invalid: 'param.invalid',
	},
	route: {
		notFound: 'route.notFound',
	},
	validation: {
		zodError: 'validation.zodError',
		error: 'validation.error',
	},
	experiment: {
		notFound: 'experiment.notFound',
		participantNotFound: 'experiment.participantNotFound',
		duplicateExperimentName: 'experiment.duplicateExperimentName',
		creationFailed: 'experiment.creationFailed',
		qualtrics: {
			notAssociated: 'experiment.qualtrics.notAssociated',
		},
	},
	participant: {
		notFound: 'participant.notFound',
		creationFailed: 'participant.creationFailed',
		duplicateParticipantNum: 'participant.duplicateParticipantNum',
		updateFailed: 'participant.updateFailed',
		deleteFailed: 'participant.deleteFailed',
		logoutFailed: 'participant.logoutFailed',
		invalidRefreshToken: 'participant.invalidRefreshToken',
		errorUpdateRefreshToken: 'participant.errorUpdateRefreshToken',
	},
	qualtrics: {
		notFound: 'qualtrics.notFound',
		apiCallFailed: 'qualtrics.apiCallFailed',
		timeout: 'qualtrics.timeout',
	},
	admin: {
		notFound: 'admin.notFound',
		updateFailed: 'admin.updateFailed',
		missingOTPInitialSecret: 'admin.otpSecret.missing',
		invalidOtp: 'admin.otp.invalid',
		invalidRefreshToken: 'admin.invalidRefreshToken',
		invalid: 'admin.invalid',
		errorUpdateRefreshToken: 'admin.errorUpdateRefreshToken',
	},
	user: {
		updateUser: 'user.updateUser.error',
	},
	category: {
		notFound: 'category.notFound',
	},
	logReport: {
		notFound: 'logReport.notFound',
		category: {
			notFound: 'logReport.category.notFound',
			unknown: 'logReport.category.unknown',
			food: {
				notFound: 'logReport.category.food.notFound',
				invalid: 'logReport.category.food.invalid',
			},
			symptoms: {
				notFound: 'logReport.category.symptoms.notFound',
				invalid: 'logReport.category.symptoms.invalid',
			},
			medications: {
				notFound: 'logReport.category.medications.notFound',
				invalid: 'logReport.category.medications.invalid',
			},
			sport: {
				notFound: 'logReport.category.sport.notFound',
				invalid: 'logReport.category.sport.invalid',
			},
			stool: {
				notFound: 'logReport.category.stool.notFound',
				invalid: 'logReport.category.stool.invalid',
			},
			supplements: {
				notFound: 'logReport.category.supplements.notFound',
				invalid: 'logReport.category.supplements.invalid',
			},
			measurements: {
				notFound: 'logReport.category.measurements.notFound',
				invalid: 'logReport.category.measurements.invalid',
			},
			sleep: {
				notFound: 'logReport.category.sleep.notFound',
				invalid: 'logReport.category.sleep.invalid',
			},
		},
	},
	savedItem: {
		notFound: 'savedItem.notFound',
		unknown: 'savedItem.unknows',
	},
	sport: {
		notFound: 'sport.notFound',
	},
	timeFrame: {
		invalid: 'timeFrame.invalid',
	},
	unknown: 'unknown',
}
